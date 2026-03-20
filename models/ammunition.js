"use strict";

const Record = require('@outlawdesigns/db-record');

class Ammunition extends Record{

  static table = 'Ammunition';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(Ammunition.database,Ammunition.table,Ammunition.primaryKey,id);
    this.publicKeys = [
      'Id','AmmunitionType','Rounds','User'
    ];
  }
}

module.exports = Ammunition;
