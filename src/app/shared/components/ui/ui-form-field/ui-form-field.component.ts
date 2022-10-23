import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-form-field',
  templateUrl: './ui-form-field.component.html',
  styleUrls: ['./ui-form-field.component.scss']
})
export class UiFormFieldComponent {
  @Input() label = '';
  @Input() hint = '';
  @Input() forId = '';
  @Input() inline = false;
}
