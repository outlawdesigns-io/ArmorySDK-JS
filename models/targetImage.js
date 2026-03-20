"use strict";

const Record = require('@outlawdesigns/db-record');

class TargetImage extends Record{

  static table = 'TargetImage';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(TargetImage.database,TargetImage.table,TargetImage.primaryKey,id);
    this.publicKeys = [
      'Id','ShootId','BinaryData', 'User'
    ];
  }
  static async getByShootId(shootId){
    let records = [];
    let model = new TargetImage();
    let ids = await model.db.table(model.table).select(model.primaryKey).where('ShootId = ' + shootId).execute();
    for(let id in ids){
      let obj = await new TargetImage(ids[id][model.primaryKey]).init();
      records.push(obj.getPublicProperties());
    }
    return records;
  }
}

module.exports = TargetImage;
