export enum GestureType {
  CROSS = 'CROSS',
  FIST = 'FIST',
  NONE = 'NONE',
  UNKNOWN = 'UNKNOWN'
}

export interface GestureResponse {
  gesture: GestureType;
}
