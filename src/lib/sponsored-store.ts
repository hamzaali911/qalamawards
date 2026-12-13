/**
 * Storage for sponsored-entry records.
 *
 * Production uses a private Vercel Blob store. `claim` relies on Blob refusing to
 * overwrite an existing pathname, which is what makes a code single-use even if two
 * people submit at the same moment. Local development uses files on disk instead.
 */
import { del, get, head, list, put, BlobNotFoundError } from '@vercel/blob';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

export interface Store {
  /** Create `path` only if it does not exist yet. Resolves false if it was already there. */
  claim(path: string, body: string): Promise<boolean>;
  exists(path: string): Promise<boolean>;
  read(path: string): Promise<string | null>;
  /** Pathnames that start with `prefix`. */
  list(prefix: string): Promise<string[]>;
  remove(path: string): Promise<void>;
}

const blobStore: Store = {
  async claim(path, body) {
    try {
      await put(path, body, {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: 'application/json',
      });
      return true;
    } catch (error) {
      // A refused write means the pathname is taken; anything else is a real failure.
      if (await this.exists(path)) return false;
      throw error;
    }
  },
  async exists(path) {
    try {
      await head(path);
      return true;
    } catch (error) {
      if (error instanceof BlobNotFoundError) return false;
      throw error;
    }
  },
  async read(path) {
    const result = await get(path, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200) return null;
    return new Response(result.stream).text();
  },
  async list(prefix) {
    const paths: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      paths.push(...page.blobs.map((blob) => blob.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return paths;
  },
  async remove(path) {
    await del(path);
  },
};

const fileStore = (root: string): Store => ({
  async claim(path, body) {
    const file = join(root, path);
    await mkdir(dirname(file), { recursive: true });
    try {
      await writeFile(file, body, { flag: 'wx' });
      return true;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'EEXIST') return false;
      throw error;
    }
  },
  async exists(path) {
    return (await this.read(path)) !== null;
  },
  async read(path) {
    try {
      return await readFile(join(root, path), 'utf8');
    } catch {
      return null;
    }
  },
  async list(prefix) {
    const dir = join(root, prefix);
    try {
      return (await readdir(dir)).map((name) => `${prefix}${name}`);
    } catch {
      return [];
    }
  },
  async remove(path) {
    await rm(join(root, path), { force: true });
  },
});

/** The store to use, or null when none is configured (the feature then stays switched off). */
export const getStore = (): Store | null => {
  if (process.env.BLOB_READ_WRITE_TOKEN) return blobStore;
  if (import.meta.env.DEV) {
    const dir = process.env.SPONSORED_DEV_DIR ?? import.meta.env.SPONSORED_DEV_DIR ?? '.sponsored-dev';
    return fileStore(join(process.cwd(), dir));
  }
  return null;
};
