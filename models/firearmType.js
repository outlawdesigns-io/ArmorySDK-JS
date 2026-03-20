"use strict";

const Record = require('@outlawdesigns/db-record');

class FirearmType extends Record{

  static table = 'FirearmType';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(FirearmType.database,FirearmType.table,FirearmType.primaryKey,id);
    this.publicKeys = [
      'Id','Manufacturer','Caliber','Model', 'LinkToProduct', 'MSRP'
    ];
  }
}

module.exports = FirearmType;
