import { FileResponse } from "../api/explorer.ts";
import CrUri, { Filesystem } from "./uri.ts";

// canCopyMoveTo checks if the files can be copied or moved to the destination.
export function canCopyMoveTo(files: FileResponse[], dst: string, isCopy: boolean): boolean {
  const dstUri = new CrUri(dst);
  const srcUri = new CrUri(files[0].path);
  // Writers of a writable share may move or copy within that share; the server checks the write level.
  if (srcUri.fs() == Filesystem.share && dstUri.fs() == Filesystem.share && srcUri.id() == dstUri.id()) {
    return true;
  }
  if (isCopy) {
    return srcUri.fs() == dstUri.fs() && srcUri.fs() == Filesystem.my;
  } else {
    switch (srcUri.fs()) {
      case Filesystem.my:
        return dstUri.fs() == Filesystem.my || dstUri.fs() == Filesystem.trash;
      case Filesystem.trash:
        return dstUri.fs() == Filesystem.my;
    }
  }

  return false;
}
