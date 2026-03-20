"use strict";

const Record = require('@outlawdesigns/db-record');

class Optic extends Record{

  static table = 'Optic';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(Optic.database,Optic.table,Optic.primaryKey,id);
    this.publicKeys = [
      'Id','OpticType', 'AcquisitionDate', 'SerialNumber', 'Price', 'User'
    ];
  }
}

module.exports = Optic;
