const mongoose = require('mongoose');

const commercialProductSchema = new mongoose.Schema(
  {
    model_name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    heating_capacity_kw: { type: Number, required: true },
    heating_capacity_btu: { type: Number },
    rated_heated_water_output_lph: { type: Number },
    rated_outlet_temp: { type: Number, default: 55 },
    max_outlet_temp: { type: Number, default: 60 },
    rated_input_power_kw: { type: Number, required: true },
    rated_input_current_a: { type: Number },
    compressor_type: { type: String, default: 'Scroll' },
    compressor_brand: { type: String, default: 'Emerson Copeland / Danfoss' },
    throttle_type: { type: String, default: 'EEV' },
    fan_type: { type: String, default: 'Axial Low Noise' },
    fan_direction: { type: String, default: 'Vertical' },
    fan_count: { type: Number, default: 1 },
    fan_input_power_w: { type: Number },
    fan_speed_rpm: { type: Number },
    evaporator_fin_type: { type: String, default: 'Hydrophilic aluminum' },
    evaporator_tube_type: { type: String, default: 'Innergroove tube' },
    heat_exchanger_type: { type: String, default: 'Shell tube high efficiency' },
    heat_exchanger_count: { type: Number, default: 1 },
    controller_type: { type: String, default: 'LCD' },
    ambient_temp_range: { type: String, default: '-10 to 45' },
    refrigerant_type: { type: String, default: 'R407C' },
    water_pipe_size: { type: String },
    water_flow_m3h: { type: Number },
    cabinet_material: { type: String, default: 'Powder coated steel' },
    unit_size: { type: String },
    weight_kg: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CommercialProduct', commercialProductSchema);
