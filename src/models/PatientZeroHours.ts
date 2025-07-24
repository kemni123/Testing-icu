import mongoose from "mongoose";
const { Schema } = mongoose;

const patientzerohoursdata = new Schema(
  {
    RecordID: { type: Number, required: true },
    Age: { type: Number, required: true },
    Gender: { type: Number, required: true },
    Height: { type: Number, required: true },
    Weight: { type: Number, required: true },

    Albumin: Number,
    ALP: Number,
    ALT: Number,
    AST: Number,
    Bilirubin: Number,
    BUN: Number,
    Cholesterol: Number,
    Creatinine: Number,
    DiasABP: Number,
    FiO2: Number,
    GCS: Number,
    Glucose: Number,
    HCO3: Number,
    HCT: Number,
    HR: Number,
    K: Number,
    Lactate: Number,
    Magnesium: Number,
    MAP: Number,
    MechVent: Number,
    Na: Number,
    NIDiasABP: Number,
    NIMAP: Number,
    NISysABP: Number,
    PaCO2: Number,
    PaO2: Number,
    pH: Number,
    Platelets: Number,
    RespRate: Number,
    SaO2: Number,
    SysABP: Number,
    Temp: Number,
    TropoI: Number,
    TropT: Number,
    Urine: Number,
    WBC: Number,
    ICUType: Number,

    SOFA: Number,
    SAPS: Number,
    Apache: Number,
  },
  { timestamps: true }
);

export default mongoose.models.patientzerohoursdata || mongoose.model("patientzerohoursdata", patientzerohoursdata);
