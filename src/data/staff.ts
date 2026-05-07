export interface SocialLinks {
  ig: string;
  fb?: string;
  lineNote?: string;
}

export interface StaffMember {
  name: string;
  role: string;
  socials: SocialLinks;
  image?: string;
}

export interface Tier {
  id: string;
  title: string;
  members: StaffMember[];
}

export const syndicateData: Tier[] = [
  {
    id: 'tier-1',
    title: 'ฝ่ายบริหาร (The Masterminds)',
    members: [
      {
        name: 'โชกุน',
        role: 'ประธานค่าย',
        image: '/images/profile/โชกุน.jpg',
        socials: {
          ig: 'https://www.instagram.com/_chxkiki_/',
          fb: 'https://www.facebook.com/thir.phathr.phrm.chaysri/'
        }
      },
      {
        name: 'พีช',
        role: 'เลขานุการ',
        image: '/images/profile/พีช.jpg',
        socials: {
          ig: 'https://www.instagram.com/peach_.148_/',
          fb: 'https://www.facebook.com/peach.suksorn'
        }
      }
    ]
  },
  {
    id: 'tier-2',
    title: 'ฝ่ายบริหารจัดการ (Vice Presidents)',
    members: [
      {
        name: 'เฟิร์ส',
        role: 'รองประธานค่าย',
        image: '/images/profile/เฟิร์ส.jpg',
        socials: {
          ig: 'https://www.instagram.com/fxrstt.ts/',
          fb: 'https://www.facebook.com/tarathip.somphon'
        }
      },
      {
        name: 'อ๋อม',
        role: 'รองประธานค่าย',
        image: '/images/profile/อ๋อม.jpg',
        socials: {
          ig: 'https://www.instagram.com/aom_thanyaz/',
          fb: 'https://www.facebook.com/thanyarat.promborisut'
        }
      },
      {
        name: 'แพรว',
        role: 'รองประธานค่าย',
        image: '/images/profile/แพรว.jpg',
        socials: {
          ig: 'https://www.instagram.com/praew.ks/',
          fb: 'https://www.facebook.com/khwanhathai.sapkaew'
        }
      }
    ]
  },
  {
    id: 'tier-3',
    title: 'ฝ่ายประสานงาน ปี 2 (Senior Coordinators)',
    members: [
      {
        name: 'สายน้ำ',
        role: 'ประสานงาน ปี 2',
        image: '/images/profile/สายน้ำ.jpg',
        socials: {
          ig: 'https://www.instagram.com/_phitchaxpha/',
          fb: 'https://www.facebook.com/phitchayapx.s.ritthithewa'
        }
      },
      {
        name: 'เบส',
        role: 'ประสานงาน ปี 2',
        image: '/images/profile/เบส.jpg',
        socials: {
          ig: 'https://www.instagram.com/py6_z/',
          fb: 'https://www.facebook.com/pongsapak.chuegoonchat'
        }
      },
      {
        name: 'ปังปอนด์',
        role: 'ประสานงาน ปี 2',
        image: '/images/profile/ปังปอนด์.jpg',
        socials: {
          ig: 'https://www.instagram.com/slwxkxrn/',
          fb: 'https://www.facebook.com/siwakorn.promkul'
        }
      },
      {
        name: 'ปาล์ม',
        role: 'ประสานงาน ปี 2',
        image: '/images/profile/ปาล์ม.jpg',
        socials: {
          ig: 'https://www.instagram.com/zeno_chyp/',
          fb: 'https://www.facebook.com/chayapon.jankaew'
        }
      }
    ]
  },
  {
    id: 'tier-4',
    title: 'ฝ่ายประสานงาน ปี 1 (Junior Coordinators)',
    members: [
      {
        name: 'มิกซ์',
        role: 'ประสานงาน ปี 1',
        image: '/images/profile/มิกซ์.jpg',
        socials: {
          ig: 'https://www.instagram.com/nxatchanon/',
          fb: 'https://www.facebook.com/imxyour.natchanon'
        }
      },
      {
        name: 'เอมายด์',
        role: 'ประสานงาน ปี 1',
        image: '/images/profile/เอมายด์.jpg',
        socials: {
          ig: 'https://www.instagram.com/archivesmya/',
          fb: 'https://www.facebook.com/phirutlakkhana.changkhit'
        }
      }
    ]
  }
];

export const departmentData: StaffMember[] = [
  {
    name: 'โชกุน',
    role: 'Timer',
    image: '/images/profile/โชกุน.jpg',
    socials: {
      ig: 'https://www.instagram.com/_chxkiki_/',
      fb: 'https://www.facebook.com/thir.phathr.phrm.chaysri/'
    }
  },
  {
    name: 'แพรว',
    role: 'ฝ่ายสัน',
    image: '/images/profile/แพรว.jpg',
    socials: {
      ig: 'https://www.instagram.com/praew.ks/',
      fb: 'https://www.facebook.com/khwanhathai.sapkaew'
    }
  },
  {
    name: 'ชมพู',
    role: 'ฝ่ายสันทนาการ (ทำฐาน)',
    image: '/images/profile/ชมพู.jpg',
    socials: {
      ig: 'https://www.instagram.com/cc_chomz/',
      fb: 'https://www.facebook.com/chompoo.sumleekaew.1'
    }
  },
  {
    name: 'ปาล์ม',
    role: 'ฝ่ายวิชาการ',
    image: '/images/profile/ปาล์ม.jpg',
    socials: {
      ig: 'https://www.instagram.com/zeno_chyp/',
      fb: 'https://www.facebook.com/chayapon.jankaew'
    }
  },
  {
    name: 'อิง',
    role: 'ฝ่ายสวัสดิการ',
    image: '/images/profile/อิง.jpg',
    socials: {
      ig: 'https://www.instagram.com/aingox05/',
      fb: 'https://www.facebook.com/ing.kittipoom.9'
    }
  },
  {
    name: 'พีช',
    role: 'ฝ่ายสถานที่',
    image: '/images/profile/พีช.jpg',
    socials: {
      ig: 'https://www.instagram.com/peach_.148_/',
      fb: 'https://www.facebook.com/peach.suksorn'
    }
  },
  {
    name: 'มุก',
    role: 'ฝ่ายพยาบาล',
    image: '/images/profile/มุก.jpg',
    socials: {
      ig: 'https://www.instagram.com/memuk_chtm/',
      fb: 'https://www.facebook.com/chutimon.sangrawee'
    }
  },
  {
    name: 'ม่านฟ้า',
    role: 'ฝ่ายศิลป์',
    image: '/images/profile/ม่านฟ้า.jpg',
    socials: {
      ig: 'https://www.instagram.com/clovxrry/',
      fb: 'https://www.facebook.com/manfa.sahwasdikul'
    }
  },
  {
    name: 'เดฟ',
    role: 'ฝ่ายทะเบียน',
    image: '/images/profile/เดฟ.jpg',
    socials: {
      ig: 'https://www.instagram.com/def_peeraz/',
      fb: 'https://www.facebook.com/peeradon.sooksrimang'
    }
  },
  {
    name: 'มิ้น',
    role: 'ฝ่ายบัญชี',
    image: '/images/profile/มิ้น.jpg',
    socials: {
      ig: 'https://www.instagram.com/nn_mixtt/',
      fb: 'https://www.facebook.com/mint.vichayaporn.3'
    }
  },
  {
    name: 'เฟิร์ส',
    role: 'ฝ่ายวัฒนธรรม',
    image: '/images/profile/เฟิร์ส.jpg',
    socials: {
      ig: 'https://www.instagram.com/fxrstt.ts/',
      fb: 'https://www.facebook.com/tarathip.somphon'
    }
  },
  {
    name: 'จอม',
    role: 'ฝ่ายพัสดุ',
    image: '/images/profile/จอม.jpg',
    socials: {
      ig: 'https://www.instagram.com/thaneeratchanon/',
      fb: 'https://www.facebook.com/chanon.thaneerat.3'
    }
  }
];
