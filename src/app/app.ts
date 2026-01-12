import {AfterViewInit, Component, ElementRef, HostListener, signal, ViewChild} from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  @ViewChild('bgCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  imageError = false;

  ngAfterViewInit() {
    const canvas = this.canvasRef.nativeElement;
    const img = new Image();

    img.onload = () => {
      this.resizeAndDraw(canvas, img);
      window.addEventListener('resize', () => this.resizeAndDraw(canvas, img));
    };

    img.onerror = () => {
      console.error('❌ /1.jpg non trovata!');
      this.imageError = true;
      canvas.classList.add('image-error'); // Debug rosso
    };

    img.src = '/1.jpg';
  }

  private resizeAndDraw(canvas: HTMLCanvasElement, img: HTMLImageElement) {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Cover: centra e scala
    const ratio = Math.max(
      canvas.width / img.width,
      canvas.height / img.height
    );
    const newWidth = img.width * ratio;
    const newHeight = img.height * ratio;
    const offsetX = (canvas.width - newWidth) / 2;
    const offsetY = (canvas.height - newHeight) / 2;

    ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);
  }
}
