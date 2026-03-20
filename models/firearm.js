"use strict";

const Record = require('@outlawdesigns/db-record');

class Firearm extends Record{

  static table = 'Firearm';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(Firearm.database,Firearm.table,Firearm.primaryKey,id);
    this.publicKeys = [
      'Id','FirearmType','NickName','Serial_Number','AcquisitionDate', 'Price', 'CurrentOptic', 'User'
    ];
  }
}

module.exports = Firearm;
