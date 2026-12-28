import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[lazyLoad]',
  standalone: true
})
export class LazyLoadDirective implements OnInit {

  @Input('lazyLoad') src!: string;

  constructor(private el: ElementRef<HTMLImageElement>) {}

  ngOnInit() {
    this.el.nativeElement.src = this.src;
  }
}
