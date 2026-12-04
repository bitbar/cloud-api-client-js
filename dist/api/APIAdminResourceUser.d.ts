import { APIAdminResource } from './APIAdminResource';
import { APIAdminResourceUserAccount } from './APIAdminResourceUserAccount';
import { APIList } from './APIList';
import { APIResource } from './APIResource';
import { APIResourceDeviceSessionStandalone } from './APIResourceDeviceSessionStandalone';
import { CollectionQueryParams, NoQueryParams } from './models/HTTP';
import { License } from './models/License';
import { Role, RoleData, RoleParams } from './models/Role';
import { User, UserConfirmDeletionData } from './models/User';
export declare class APIAdminResourceUser extends APIResource<User> {
    constructor(parent: APIAdminResource, id: number);
    remove(): APIResource<User, NoQueryParams, void>;
    confirmDeletion(): APIResource<User, NoQueryParams, UserConfirmDeletionData>;
    disable(): APIResource<User, NoQueryParams, void>;
    enable(): APIResource<User, NoQueryParams, void>;
    licenses(): APIList<License, CollectionQueryParams, void>;
    resendActivation(): APIResource<User, NoQueryParams, void>;
    account(): APIAdminResourceUserAccount;
    deviceSession(id: number): APIResourceDeviceSessionStandalone;
    roles(): APIList<Role, RoleParams, RoleData>;
    role(id: number): APIResource<Role, RoleParams, void>;
}
export default APIAdminResourceUser;
