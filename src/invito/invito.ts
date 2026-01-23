import {AfterViewInit, Component, ElementRef, ViewChild} from '@angular/core';
import gsap from "gsap";

@Component({
  selector: 'app-invito',
  imports: [],
  templateUrl: './invito.html',
  styleUrl: './invito.css',
})
export class Invito implements AfterViewInit {


  @ViewChild('envelope') envelope!: ElementRef;
  @ViewChild('leftFlap') leftFlap!: ElementRef;
  @ViewChild('rightFlap') rightFlap!: ElementRef;
  @ViewChild('waxSeal') waxSeal!: ElementRef;
  @ViewChild('content') content!: ElementRef;
  @ViewChild('photo') photo!: ElementRef;
  @ViewChild('saveDate') saveDate!: ElementRef;
  @ViewChild('date') date!: ElementRef;
  @ViewChild('names') names!: ElementRef;

  opened = false;

  ngAfterViewInit(): void {
    // ✅ stato iniziale “blindato”
    gsap.set(this.content.nativeElement, { opacity: 0, scale: 1 });
    gsap.set(this.leftFlap.nativeElement, { x: 0, rotationY: 28 });
    gsap.set(this.rightFlap.nativeElement, { x: 0, rotationY: -28 });
    gsap.set(this.waxSeal.nativeElement, { opacity: 1, scale: 1, rotation: 0, x: 0, y: 0 });
  }

  openEnvelope() {
    if (this.opened) return;
    this.opened = true;

    const tl = gsap.timeline();

    // Sigillo (stacca)
    tl.to(this.waxSeal.nativeElement, {
      scale: 1.35, rotation: 18, duration: 0.35, ease: "back.out(2)"
    })
      .to(this.waxSeal.nativeElement, {
        scale: 0.7, rotation: -200, y: 10, opacity: 0, duration: 0.7, ease: "power2.in"
      }, "-=0.15")

      // ✅ lembi aprono verso fuori + scappano lateralmente
      .to(this.leftFlap.nativeElement, {
        rotationY: -120, x: -180, duration: 1.25, ease: "power2.inOut"
      }, "-=0.05")
      .to(this.rightFlap.nativeElement, {
        rotationY: 120, x: 180, duration: 1.25, ease: "power2.inOut"
      }, "<")

      // contenuto entra
      .to(this.content.nativeElement, {
        opacity: 1, duration: 0.25, ease: "power1.out"
      }, "-=0.35")
      .to(this.content.nativeElement, {
        scale: 1.05, duration: 1.4, ease: "elastic.out(1, 0.6)"
      }, "<");

    // testi/foto
    gsap.fromTo(this.photo.nativeElement, { scale: 1.1, opacity: 0 }, {
      scale: 1, opacity: 1, duration: 1.2, delay: 1.1, ease: "back.out(2)"
    });

    gsap.fromTo([this.saveDate.nativeElement, this.date.nativeElement, this.names.nativeElement],
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, delay: 1.6, stagger: 0.35, ease: "back.out(2)" }
    );

    // ✅ dopo l’apertura non serve più la busta sopra (evita overlay strani)
    tl.set(this.envelope.nativeElement, { pointerEvents: 'none' }, ">-0.2");
  }
}
