import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css'],
  standalone: true,
  imports: [FormsModule]  // <-- important for ngModel and NgForm
})
export class BookingComponent {
  constructor() {}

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
