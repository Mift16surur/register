// KategoriSdmk
export interface KategoriSdmkEntity {
  id: string;
  desc: string;
}

export interface KategoriSdmkCreateDTO {
  desc: string;
}

export interface KategoriSdmkUpdateDTO {
  desc?: string;
}

// RumpunSdmk
export interface RumpunSdmkEntity {
  id: string;
  kategoriSdmkId: string;
  desc: string;
}

export interface RumpunSdmkCreateDTO {
  kategoriSdmkId: string;
  desc: string;
}

export interface RumpunSdmkUpdateDTO {
  kategoriSdmkId?: string;
  desc?: string;
}

// SubRumpunSdmk
export interface SubRumpunSdmkEntity {
  id: string;
  rumpunSdmkId: string;
  desc: string;
}

export interface SubRumpunSdmkCreateDTO {
  rumpunSdmkId: string;
  desc: string;
}

export interface SubRumpunSdmkUpdateDTO {
  rumpunSdmkId?: string;
  desc?: string;
}

// JenisSdmk
export interface JenisSdmkEntity {
  id: string;
  subRumpunSdmkId: string;
  desc: string;
}

export interface JenisSdmkCreateDTO {
  subRumpunSdmkId: string;
  desc: string;
}

export interface JenisSdmkUpdateDTO {
  subRumpunSdmkId?: string;
  desc?: string;
}
