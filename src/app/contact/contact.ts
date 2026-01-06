import { Component } from '@angular/core';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [],
    templateUrl: './contact.html',
    styleUrl: './contact.css'
})
export class Contact {
    submitFeedback(event: Event) {
        event.preventDefault();
        console.log('Feedback submitted');
        alert('Thank you for your feedback!');
    }
}
