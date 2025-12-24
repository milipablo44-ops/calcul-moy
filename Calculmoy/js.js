
let arb_c = document.getElementById("arb_c");
let arb_ch = document.getElementById("arb_ch");
let arb_s = document.getElementById("arb_s");
let arb_box = document.getElementById("arb_box");

let frc_c = document.getElementById("frc_c");
let frc_ch = document.getElementById("frc_ch");
let frc_s = document.getElementById("frc_s");
let frc_box = document.getElementById("frc_box");

let eng_c = document.getElementById("eng_c");
let eng_ch = document.getElementById("eng_ch");
let eng_s = document.getElementById("eng_s");
let eng_box = document.getElementById("eng_box");

let math_c1 = document.getElementById("math_c1");
let math_c2 = document.getElementById("math_c2");
let math_s = document.getElementById("math_s");
let math_box = document.getElementById("math_box");

let phy_c = document.getElementById("phy_c");
let phy_tp = document.getElementById("phy_tp");
let phy_s = document.getElementById("phy_s");
let phy_box = document.getElementById("phy_box");


let info_c = document.getElementById("info_c");
let info_ch = document.getElementById("info_ch");
let info_s = document.getElementById("info_s");
let info_box = document.getElementById("info_box");


let tech_c = document.getElementById("tech_c");
let tech_ch = document.getElementById("tech_ch");
let tech_s = document.getElementById("tech_s");
let tech_box = document.getElementById("tech_box");


let his_c = document.getElementById("his_c");
let his_ch = document.getElementById("his_ch");
let his_s = document.getElementById("his_s");
let his_box = document.getElementById("his_box");


let geo_c = document.getElementById("geo_c");
let geo_ch = document.getElementById("geo_ch");
let geo_s = document.getElementById("geo_s");
let geo_box = document.getElementById("geo_box");


let isl_c = document.getElementById("isl_c");
let isl_ch = document.getElementById("isl_ch");
let isl_s = document.getElementById("isl_s");
let isl_box = document.getElementById("isl_box");

let mad_c = document.getElementById("mad_c");
let mad_ch = document.getElementById("mad_ch");
let mad_s = document.getElementById("mad_s");
let mad_box = document.getElementById("mad_box");

let bad_c = document.getElementById("bad_c");
let bad_s = document.getElementById("bad_s");
let bad_box = document.getElementById("bad_box");

let cal = document.getElementById("cal")
let moy_h1 = document.getElementById("moy_h1");



arb_box.checked = true;
frc_box.checked = true;
eng_box.checked = true;
math_box.checked = true;
phy_box.checked = true;
info_box.checked = true;
tech_box.checked = true;
his_box.checked = true;
geo_box.checked = true;
isl_box.checked = true;
mad_box.checked = true;
bad_box.checked = true;







cal.addEventListener("click",async function name() {

    let arb = (Number(arb_c.value) + Number(arb_ch.value) + Number(arb_s.value) * 2) / 4;
    let frc = (Number(frc_c.value) + Number(frc_ch.value) + Number(frc_s.value) * 2) / 4;
    let eng = (Number(eng_c.value) + Number(eng_ch.value) + Number(eng_s.value) * 2) / 4;

    let math = (Number(math_c1.value) + Number(math_c2.value) + Number(math_s.value) * 2) / 4;

    let phy = (Number(phy_c.value) + Number(phy_tp.value) + Number(phy_s.value) * 2) / 4;

    let info = (Number(info_c.value) + Number(info_ch.value) + Number(info_s.value) * 2) / 4;

    let tech = (Number(tech_c.value) + Number(tech_ch.value) + Number(tech_s.value) * 2) / 4;

    let his = (Number(his_c.value) + Number(his_ch.value) + Number(his_s.value) * 2) / 4;

    let geo = (Number(geo_c.value) + Number(geo_ch.value) + Number(geo_s.value) * 2) / 4;

    let isl = (Number(isl_c.value) + Number(isl_ch.value) + Number(isl_s.value) * 2) / 4;

    let mad = (Number(mad_c.value) + Number(mad_ch.value) + Number(mad_s.value) * 2) / 4;

    let bad = (Number(bad_c.value) + Number(bad_s.value) * 2) / 3;

    let cof = 23;
    let moy = 0;

    if (arb_box.checked === true){
      moy += (arb * 2);
    }else{
      cof -= 2;
    };
    if (frc_box.checked === true){
      moy += (frc * 2);
    }else{
      cof -= 2;
    };
    if (eng_box.checked === true){
      moy += (eng * 2);
    }else{
      cof -= 2;
    };
    if (math_box.checked === true){
      moy += (math * 4);
    }else{
      cof -= 4;
    };
    if (phy_box.checked === true){
      moy += (phy * 3);
    }else{
      cof -= 3;
    };
    if (info_box.checked === true){
      moy += (info * 3);
    }else{
      cof -= 3;
    };
    if (tech_box.checked === true){
      moy += (tech * 2);
    }else{
      cof -= 2;
    };
    if (his_box.checked === true){
      moy += (his);
    }else{
      cof -= 1;
    };
    if (geo_box.checked === true){
      moy += (geo);
    }else{
      cof -= 1;
    };
    if (isl_box.checked === true){
      moy += (isl);
    }else{
      cof -= 1;
    };
    if (mad_box.checked === true){
      moy += (mad);
    }else{
      cof -= 1;
    };
    if (bad_box.checked === true){
      moy += (bad);
    }else{
      cof -= 1;
    };


    moy = moy / cof;

    moy_h1.innerHTML = moy;

    
})