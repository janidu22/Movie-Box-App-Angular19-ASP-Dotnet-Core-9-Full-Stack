import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { toBase64 } from '../../functions/toBase64';

@Component({
  selector: 'app-input-img',
  imports: [MatButton],
  templateUrl: './input-img.component.html',
  styleUrl: './input-img.component.css',
})
export class InputImgComponent {
  @Input({ required: true })
  title!: string;

  @Input()
  imageUrl?: string;

  @Output()
  selectedFile = new EventEmitter<File>();

  imageBase64?: string;

  change(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file: File = input.files[0];
      toBase64(file)
        .then((val: string) => (this.imageBase64 = val))
        .catch((err) => console.log(err));

      this.selectedFile.emit(file);
      this.imageUrl = undefined;
    }
  }
}
