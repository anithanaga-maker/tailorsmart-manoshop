import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
  standalone: true,
})
export class GalleryComponent {
  gallery = [



    'assets/kidsdress-2.avif',
    'assets/kidsdress.avif',
    'assets/uniformgallery1.jpeg',
    'assets/uniformgallery2.jpg',
    'assets/uniformgallery3.jpg',
    'assets/unifomgallery5.jpg',
    'assets/unifromgallery6.jpg',

    'assets/galleryImage-1.jpg',
    'assets/galleryImage-2.jpg',
    'assets/gallery3.jpg',
    'assets/gallery4.jpg',
    'assets/gallery6.png',
    'assets/galleryImage-6.jpg',
    'assets/gallery1.png',
    'assets/gallery1.png',
    'assets/gallery2.webp',
    'assets/gallery7.jpg',
    'assets/gallery8.jpg',
    'assets/gallerymen1.png',

  ];
}
