import {CommonModule, isPlatformBrowser} from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  Input,
  OnDestroy,
  PLATFORM_ID,
  signal,
  ViewChild
} from '@angular/core';

@Component({
  selector: 'om-ripple',
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./ngx-ripple.component.html",
  styleUrl: "./ngx-ripple.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxRippleComponent implements AfterViewInit, OnDestroy {
  @ViewChild("OmRippleRef") rippleRef!: ElementRef<HTMLElement>;

  @Input("styleClass")
  styleClass?: string;

  @Input("rippleColor")
  set rippleColor(color: string) {
    this.style["--om-ripple-color"] = color;
  }

  @Input("rippleBorderColor")
  set rippleBorderColor(color: string) {
    this.style["--om-ripple-border-color"] = color;
  }

  @Input("animationDuration")
  set animationDuration(duration: string) {
    this.style["--om-ripple-animation-duration"] = duration;
  }

  style: any = {};

  isInView = signal(false);
  private intersectionObserver?: IntersectionObserver;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object
  ) {
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.intersectionObserver = new IntersectionObserver(([entry]) => {
        this.isInView.set(entry.isIntersecting);
      });
      this.intersectionObserver.observe(this.rippleRef.nativeElement);
    }
  }

  ngOnDestroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }
}
