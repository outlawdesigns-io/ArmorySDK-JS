"use strict";

const Record = require('@outlawdesigns/db-record');

class Caliber extends Record{

  static table = 'Caliber';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(Caliber.database,Caliber.table,Caliber.primaryKey,id);
    this.publicKeys = [
      'Id','Label'
    ];
  }
}

module.exports = Caliber;
