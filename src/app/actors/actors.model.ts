export interface ActorDTO {
  id: number;
  name: string;
  dateOfBirth: Date;
  image?: string;
}

export interface ActorCreationDTO {
  name: string;
  dateOfBirth: Date;
  image?: File;
}
