import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: true,
  imports: [FormsModule]  // <-- important for ngModel and NgForm
})
export class ContactComponent {
  constructor() { }
  onSubmit(bookingForm: NgForm) {
    if (bookingForm.valid) {
      const formData = bookingForm.value;
      console.log('Form Submitted!', formData);
      alert(`Thank you, ${formData.name}! Your appointment is booked for ${formData.date}.`);
      bookingForm.reset();
    } else {
      console.log('Form is invalid');
      alert('Please fill all required fields.');
    }
  }
}
