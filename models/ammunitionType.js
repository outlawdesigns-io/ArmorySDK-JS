"use strict";

const Record = require('@outlawdesigns/db-record');

class AmmunitionType extends Record{

  static table = 'AmmunitionType';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(AmmunitionType.database,AmmunitionType.table,AmmunitionType.primaryKey,id);
    this.publicKeys = [
      'Id','Manufacturer','Caliber','BulletWeight','Casing','BulletType','MuzzleVelocity'
    ];
  }
}

module.exports = AmmunitionType;
