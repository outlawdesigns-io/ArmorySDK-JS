const AmmoPurchase = require('./models/ammopurchase');
const Ammunition = require('./models/ammunition');
const AmmunitionType = require('./models/ammunitionType.js');
const Caliber = require('./models/caliber.js');
const FirearmImage = require('./models/firearmImage.js');
const Firearm = require('./models/firearm.js');
const FirearmType = require('./models/firearmType.js');
const Manufacturer = require('./models/manufacturer.js');
const Optic = require('./models/optic.js');
const OpticType = require('./models/opticType.js');
const Shoot = require('./models/shoot.js');
const TargetImage = require('./models/targetImage.js');
const Vendor = require('./models/vendor.js');


const models = {
  ammopurchase: (id) => new AmmoPurchase(id),
  ammo: (id) => new Ammunition(id),
  ammotype: (id) => new AmmunitionType(id),
  caliber: (id) => new Caliber(id),
  firearmimage: (id) => new FirearmImage(id),
  firearm: (id) => new Firearm(id),
  firearmtype: (id) => new FirearmType(id),
  manufacturer: (id)=> new Manufacturer(id),
  optic: (id)=> new Optic(id),
  optictype: (id)=> new OpticType(id),
  shoot: (id)=> new Shoot(id),
  targetimage: (id)=> new TargetImage(id),
  vendor: (id)=> new Vendor(id),
}

const modelClasses = {
  ammopurchase:AmmoPurchase,
  ammo:Ammunition,
  ammotype:AmmunitionType,
  caliber:Caliber,
  firearmimage:FirearmImage,
  firearm:Firearm,
  firearmtype:FirearmType,
  manufacturer:Manufacturer,
  optic:Optic,
  optictype:OpticType,
  shoot:Shoot,
  targetimage:TargetImage,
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
