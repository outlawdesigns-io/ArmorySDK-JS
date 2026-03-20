"use strict";

const Record = require('@outlawdesigns/db-record');

class Manufacturer extends Record{

  static table = 'Manufacturer';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(Manufacturer.database,Manufacturer.table,Manufacturer.primaryKey,id);
    this.publicKeys = [
      'Id','Name','Website', 'Firearm', 'Ammo', 'Optic'
    ];
  }
}

module.exports = Manufacturer;
