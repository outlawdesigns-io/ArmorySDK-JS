"use strict";

const Record = require('@outlawdesigns/db-record');

class FirearmImage extends Record{

  static table = 'FirearmImage';
  static primaryKey = 'Id';
  static get database(){
    return process.env.ARMORY_MYSQL_DB || 'Armory';
  }

  constructor(id){
    super(FirearmImage.database,FirearmImage.table,FirearmImage.primaryKey,id);
    this.publicKeys = [
      'Id','BinaryData','Firearm','Optic', 'User'
    ];
  }
  static async getByFirearmId(firearmId){
    let records = [];
    let model = new FirearmImage();
    let ids = await model.db.table(model.table).select(model.primaryKey).where('Firearm = ?', [firearmId]).execute();
    for(let id in ids){
      let obj = await new FirearmImage(ids[id][model.primaryKey]).init();
      records.push(obj.getPublicProperties());
    }
    return records;
  }
}

module.exports = FirearmImage;
