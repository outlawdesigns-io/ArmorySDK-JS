"use strict";

const Record = require('@outlawdesigns/db-record');

class Vendor extends Record{

  static table = 'Vendor';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(Vendor.database,Vendor.table,Vendor.primaryKey,id);
    this.publicKeys = [
      'Id','Name','Website', 'User'
    ];
  }
}

module.exports = Vendor;
