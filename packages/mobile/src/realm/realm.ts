import Realm from 'realm';
import { BagMultiSchema, BagSchema, CompanyCustomerSchema, ConfigBagSchema, ContactSchema, CustomerSchema, LevelContactSchema, TaxSchema } from './models';

const config = {
  path: 'ORes.realm',
  schemaVersion: 51,
  deleteRealmIfMigrationNeeded: true,
  schema: [
    BagSchema,
    ConfigBagSchema,
    TaxSchema,
    BagMultiSchema,
    ContactSchema,
    LevelContactSchema,
    CustomerSchema,
    CompanyCustomerSchema,
  ],
};

export class RealmDatabase {
  static currentInstance: any = null;
  constructor() {
  }

  public static getInstance() {
    try {
      if (!this.currentInstance) this.currentInstance = new RealmDatabase();
      return this.currentInstance;
    } catch (e) {
      console.log(e);
      return null;
    }
  }

  open() {
    try {
      return Realm.open(config);
    } catch (e) {
      console.log(e);
      return null;
    }
  }

  config() {
    return config;
  }
}