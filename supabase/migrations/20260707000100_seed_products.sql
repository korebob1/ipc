-- 카탈로그 Rev 5.0 기준 제품 시드. (category, name) 기준 upsert 이라 재실행 안전.
insert into public.products (category, subgroup, name, features, specs, sort_order) values
-- ── 인쇄용 잉크 : 그라비어 ──
('inks','gravure','ECO-FINE','화관법 대응, High-Retort & Toluene free','{"type":"표쇄/이쇄","substrates":"OPP·PET·NY"}',10),
('inks','gravure','LPTOP','OPP 전용 저취 잉크','{"type":"표쇄용","substrates":"OPP"}',20),
('inks','gravure','FPP','스크래치 및 광택 우수','{"type":"표쇄용","substrates":"PE(Treated)"}',30),
('inks','gravure','ECO-PNT','지용 Type, 내열성 우수','{"type":"지용","substrates":"Paper"}',40),
('inks','gravure','ECO-FOIL','Foil용, 내열 및 접착 우수','{"type":"Foil용","substrates":"AL Foil"}',50),
-- ── 인쇄용 잉크 : 친환경 시리즈 ──
('inks','eco','ECO-GREEN series','알코올계 용매로 화관법 자유, 1액형, 각종 후가공 및 Retort 가능 (로토그라비어)','{"type":"1액 · 알코올","substrates":"OPP·PET·NY·PE"}',60),
('inks','eco','AQUA-FLEX series','고농도 저점도로 인쇄 트러블 최소화, 재용해 우수, 연속작업 가능 (플렉소·로토그라비어)','{"type":"1액 · 수성","substrates":"OPP·PET·NY·Paper·Foil"}',70),

-- ── 기능성 코팅제 : 산업용 ──
('coatings','industrial','IUV-EMD','가전 표면용 PET 필름 코팅제(Inner), 필름 안쪽 코팅 후 증착 가능, 강판 라미 가능','{"type":"임프린트 UV(무용제)","sc":"100","visc":"900~1,100"}',10),
('coatings','industrial','IUV-OMD','가전 표면용 PET 필름 코팅제(Outer), 표쇄면 패턴 구현, 경도·내화학성 우수','{"type":"임프린트 UV(무용제)","sc":"100","visc":"600~700"}',20),
('coatings','industrial','HC-70(G)','가전 표면제/데코용 UV 하드코팅, 경도·성형 가공성 우수 (유광)','{"type":"UV 하드(용제)","sc":"40","visc":"4~7"}',30),
('coatings','industrial','HC-70(MG)','유광/무광 비율 혼합으로 적정 광택 구현 (무광)','{"type":"UV 하드(용제)","sc":"40","visc":"15~25"}',40),
('coatings','industrial','IP-HCMD(G)','기능성 필름 적용, 1코트로 색상·광택 구현 (유광)','{"type":"열경화(용제)","sc":"57","visc":"950~1,100"}',50),
('coatings','industrial','IP-HCMD(MG)','유·무광 혼합 및 착색제 사용 가능 (무광)','{"type":"열경화(용제)","sc":"54","visc":"150~170"}',60),
-- ── 기능성 코팅제 : 기능성 ──
('coatings','functional','Matt OPV','Tol-Free type 표면 Matt 코팅제, 매트성·인쇄성·내스크래치 매우 우수','{"type":"매트제"}',70),
('coatings','functional','Lid OPV','Lid foil용 OP제, 내열성 우수','{"type":"OPV"}',80),
('coatings','functional','PIS','IT·산업용 Halogen-Free 전도성 Black 잉크','{"type":"전도성"}',90),
('coatings','functional','NCU / TCA','IT·산업용 Halogen-Free 컬러 잉크, 차광용 가능','{"type":"전도성"}',100),
('coatings','functional','Sunblock','자외선 파장 차단용 투명 코팅제','{"type":"차단"}',110),
('coatings','functional','PRIMER','각종 피착물(잉크·점착제·UV INK) 접착 보완용','{"type":"프라이머"}',120),
('coatings','functional','Release','피착물 전사용 이형 코팅제','{"type":"이형"}',130),
('coatings','functional','HEAT SEAL','PTP 의약 포장용 접착제','{"type":"히트씰"}',140),
('coatings','functional','Carrier Film','전자부품 캐리어 필름용 코팅제','{"type":"캐리어"}',150),

-- ── 라미네이팅 접착제 : 용제형 ──
('adhesives','solvent','AQ-L700','친환경, 일반 범용','{"type":"EtOH · 2액","sc":"58~62","visc":"500~1,500","hardener":"AQ-L100","ratio":"100:11"}',10),
('adhesives','solvent','LAMI-2300A','일반 범용','{"type":"2액","sc":"68~72","visc":"1,500~3,000","hardener":"HD-2300B","ratio":"100:10"}',20),
('adhesives','solvent','LAMI-2306A','접착강도 우수','{"type":"2액","sc":"68~72","visc":"1,500~3,000","hardener":"HD-2300B","ratio":"100:12.5"}',30),
('adhesives','solvent','HDL-292','내열성 매우 우수 (Retort)','{"type":"2액","sc":"64~66","visc":"2,000~4,000","hardener":"HD-2200B","ratio":"100:15"}',40),
('adhesives','solvent','HDL-294','내열성·Wetting성 매우 우수 (Retort)','{"type":"2액","sc":"64~66","visc":"1,000~3,000","hardener":"HD-2200B","ratio":"100:15"}',50),
('adhesives','solvent','HDL-280','Wetting성 매우 우수 (Retort)','{"type":"2액","sc":"64~66","visc":"1,000~2,000","hardener":"HD-2200B","ratio":"100:15"}',60),
('adhesives','solvent','HDL-270','내열성 매우 우수 (Retort)','{"type":"2액","sc":"64~66","visc":"2,000~4,000","hardener":"HD-2200B","ratio":"100:15"}',70),
('adhesives','solvent','HDL-260','내열성 우수 (Retort)','{"type":"2액","sc":"58~62","visc":"2,000~4,000","hardener":"HD-2200B","ratio":"100:10"}',80),
('adhesives','solvent','LAMI-2204CS','접착강도 우수 (Semi-Retort)','{"type":"2액","sc":"63~67","visc":"2,000~4,000","hardener":"HD-2200B","ratio":"100:15"}',90),
('adhesives','solvent','LAMI-2200E','일반 범용 (Semi-Retort)','{"type":"2액","sc":"63~67","visc":"2,000~4,000","hardener":"HD-2200B","ratio":"100:12"}',100),
('adhesives','solvent','SDL-7300','속경화형 (Hot fill, Boil)','{"type":"2액","sc":"68~72","visc":"5,000~9,000","hardener":"HD-7300B","ratio":"100:75"}',110),
('adhesives','solvent','SDL-7400','속경화형, slip 저하 없음 (Semi-Retort)','{"type":"2액","sc":"68~72","visc":"5,000~9,000","hardener":"HD-7400B","ratio":"100:75"}',120),
('adhesives','solvent','LAMI-2265E','저점도','{"type":"2액","sc":"63~67","visc":"600~1,200","hardener":"HD-2207B","ratio":"100:10"}',130),
('adhesives','solvent','LAMI-2207E','무황변 타입','{"type":"2액","sc":"63~67","visc":"700~1,500","hardener":"HD-2207B","ratio":"100:10"}',140),
-- ── 라미네이팅 접착제 : 친환경(무용제·에탄올) ──
('adhesives','eco','SF-1100N','친환경, 일반 범용','{"type":"1액 · 무용제","sc":"100","visc":"400~800(90℃)","hardener":"H2O(가습)","ratio":"-"}',150),
('adhesives','eco','SF-1280N','범용','{"type":"2액 · 무용제","sc":"100","visc":"2,500~4,500","hardener":"HD-1280B","ratio":"100:50"}',160),
('adhesives','eco','SF-1290N','저점도, Wetting성 우수, 증착 사양','{"type":"2액 · 무용제","sc":"100","visc":"1,100~2,100","hardener":"HD-1290B","ratio":"100:80"}',170),
('adhesives','eco','SF-1294N','속경화, 증착사양, 슬립성 저하 적음','{"type":"2액 · 무용제","sc":"100","visc":"3,000~7,000","hardener":"HD-1294B","ratio":"100:80"}',180),
-- ── 라미네이팅 접착제 : AC제 ──
('adhesives','ac','AC-3285','Water·알코올 희석 가능, 저취','{"type":"2액 · Water","sc":"9~11","visc":"50~150","hardener":"HD-3285B","ratio":"100:3"}',190),
('adhesives','ac','AC-3250','일반 범용, 접착강도 우수','{"type":"2액 · EA","sc":"49~51","visc":"1,500~2,000","hardener":"HD-2200B","ratio":"100:17"}',200),

-- ── 잉크 바인더 수지 ──
('binders',null,'RU-030M','매우 우수한 합지 가공성','{"type":"MEK","sc":"30","visc":"1,000~1,500"}',10),
('binders',null,'RU-030E','우수한 인쇄성, 우수한 합지 가공성','{"type":"EA","sc":"30","visc":"1,000~1,500"}',20),
('binders',null,'RU-030T','우수한 합지 가공성','{"type":"Tol","sc":"30","visc":"2,000~2,600"}',30),
('binders',null,'RU-030EN(II)','우수한 합지 가공성, 저점도','{"type":"EA","sc":"30","visc":"800~1,200"}',40),
('binders',null,'RU-130E','매우 우수한 인쇄성, 우수한 합지 가공성','{"type":"EA","sc":"30","visc":"1,000~1,500"}',50),
('binders',null,'RU-130EH','매우 우수한 인쇄성, 우수한 합지 가공성','{"type":"EA","sc":"30","visc":"1,400~2,000"}',60),
('binders',null,'RU-130T','매우 우수한 인쇄성, 우수한 합지 가공성','{"type":"Tol","sc":"30","visc":"2,000~3,000"}',70),
('binders',null,'RU-160','우수한 인쇄성, 매우 우수한 가공성','{"type":"EA · MEK","sc":"30","visc":"500~1,000"}',80),
('binders',null,'RU-151E','고고형분 수지, 매우 우수한 인쇄성','{"type":"EA","sc":"51","visc":"1,500~3,000"}',90),
('binders',null,'ARN-635','알코올 타입 수지','{"type":"EA · n-PA","sc":"35","visc":"1,500~2,000"}',100),
('binders',null,'ARN-730MA','알코올 타입 수지, 저점도','{"type":"MA · n-PA","sc":"30","visc":"200~400"}',110),
('binders',null,'RU-331','우수한 재용해성, 매우 우수한 인쇄성','{"type":"Aromatic","sc":"30","visc":"1,000~1,500"}',120),
('binders',null,'IOL-600','PET 접착성 증진 (폴리올)','{"type":"Aliphatic","sc":"100","visc":"6,000~9,000(80℃)"}',130),
('binders',null,'IOL-610','PET 접착성 증진, VOC 저감 (폴리올)','{"type":"Aliphatic","sc":"70","visc":"100~300"}',140),
('binders',null,'IOL-620','고고형분, VOC 저감 (폴리올)','{"type":"Aliphatic","sc":"100","visc":"12,000~15,000"}',150),
('binders',null,'ADP-850','OPP·PET 접착성 증진 (접착 증진제)','{"type":"MEK","sc":"46","visc":"15~18s (Zahn#4)"}',160)
on conflict (category, name) do update set
  subgroup = excluded.subgroup,
  features = excluded.features,
  specs = excluded.specs,
  sort_order = excluded.sort_order;
