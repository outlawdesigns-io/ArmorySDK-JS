const AmmoPurchase = require('./models/ammopurchase');
const Ammunition = require('./models/ammunition');
const AmmunitionType = require('./models/ammunitionType.js');
const Caliber = require('./models/caliber.js');
const Firearm = require('./models/firearmImage.js');
const FirearmImage = require('./models/firearm.js');
const FirearmType = require('./models/firearmType.js');
const Manufacturer = require('./models/manufacturer.js');
const Optic = require('./models/optic.js');
const OpticType = require('./models/opticType.js');
const Shoot = require('./models/shoot.js');
const TargetImage = require('./models/targetImage.js');
const Vendor = require('./models/vendor.js');


const models = {
  ammoPurchase: () => new AmmoPurchase(id),
  ammunition: () => new Ammunition(id),
  ammunitionType: (id) => new AmmunitionType(id),
  caliber: (id) => new Caliber(id),
  firearmImage: (id) => new FirearmImage(id),
  firearm: (id) => new Firearm(id),
  firearmType: () => new FirearmType(id),
  manufacturer: ()=> new Manufacturer(id),
  optic: ()=> new Optic(id),
  opticType: ()=> new OpticType(id),
  shoot: ()=> new Shoot(id),
  targetImage: ()=> new TargetImage(id),
  vendor: ()=> new Vendor(id),
}

const modelClasses = {
  ammoPurchase:AmmoPurchase,
  ammunition:Ammunition,
  ammunitionType:AmmunitionType,
  caliber:Caliber,
  firearmImage:FirearmImage,
  firearm:Firearm,
  firearmType:FirearmType,
  manufacturer:Manufacturer,
  optic:Optic,
  opticType:OpticType,
  shoot:Shoot,
  targetImage:TargetImage,
  vendor:Vendor
}

module.exports = {
  get: (name,id) => {
    if(!models[name]){
      throw new Error(`Model ${name} does not exist`);
    }
    return models[name](id);
  },
  getClass: (name) => {
    if(!modelClasses[name]){
      throw new Error(`Model ${name} does not exist`);
    }
    return modelClasses[name];
  }
}
