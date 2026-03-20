"use strict";

const Record = require('@outlawdesigns/db-record');

class OpticType extends Record{

  static table = 'OpticType';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(OpticType.database,OpticType.table,OpticType.primaryKey,id);
    this.publicKeys = [
      'Id','Manufacturer', 'Name', 'MagnificationTimes', 'LinkToProduct', 'MSRP'
    ];
  }
}

module.exports = OpticType;
