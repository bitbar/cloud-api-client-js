import {API} from '../API';
import {APIEntity} from './APIEntity';
import {APIList} from './APIList';
import {FilesQueryParams} from './class/FilesQueryParams';
import {FileData, UploadObj, UserFile} from './models/UserFile';
import {isNodeJs} from '../utils';


export class APIListFiles extends APIList<UserFile, FilesQueryParams, FileData | FormData> {

  /**
   * /files
   */
  constructor(parent: APIEntity | API) {
    super(parent);
    this.push('files');
  }

  /**
   * Simplifies process of uploading
   * /files
   */
  upload(obj: UploadObj): this {
    // For NodeJS
    if (isNodeJs()) {
      return this.nodeUpload(obj);
    } else {
      /**
       * Browser
       * @todo
       */
      throw new Error('Not supported yet!');
    }
  }

  private nodeUpload(file: UploadObj): this {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- Load Node-only dependency inside the upload path.
    const fs = require('fs');
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- Load Node-only dependency inside the upload path.
    const FormData = require('form-data');
    const form = new FormData();
    form.append('file', fs.createReadStream(file.dir + '/' + file.filename), {
      filename: file.filename
    });
    return this.post().headers(form.getHeaders()).data(form);
  }

}

export default APIListFiles
