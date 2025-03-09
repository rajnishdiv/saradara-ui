import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  private offcanvas: HTMLElement | null = null;
  private toggler: HTMLElement | null = null;
  private menuLabels: NodeListOf<HTMLElement> | null = null;
  private maximizeIcon: HTMLElement | null = null;
  private minimizeIcon: HTMLElement | null = null;
  private mainContainer: HTMLElement | null = null;

  constructor() { }

  initialize() {
    this.offcanvas = document.getElementById('offcanvasDarkNavbar');
    this.toggler = document.querySelector('.navbar-toggler');
    this.menuLabels = document.querySelectorAll('.menu-label');
    this.maximizeIcon = document.querySelector('.fa-maximize');
    this.minimizeIcon = document.querySelector('.fa-minimize');
    this.mainContainer = document.querySelector('.main-container');

    this.adjustOffcanvasPosition();
    this.applyStateFromStorage();

    window.addEventListener('resize', () => this.adjustOffcanvasPosition());

    if (this.maximizeIcon) {
      this.maximizeIcon.onclick = () => this.maximize();
    }
    if (this.minimizeIcon) {
      this.minimizeIcon.onclick = () => this.minimize();
    }
  }

  private adjustOffcanvasPosition() {
    if (this.offcanvas) {
      if (window.innerWidth > 768) {
        this.offcanvas.classList.add('offcanvas-start');
        this.offcanvas.classList.remove('offcanvas-end');
      } else {
        this.offcanvas.classList.add('offcanvas-end');
        this.offcanvas.classList.remove('offcanvas-start');
      }
    }
  }

  private applyStateFromStorage() {
    const state = localStorage.getItem('menuState');
    if (this.menuLabels && this.maximizeIcon && this.minimizeIcon && this.mainContainer) {
      if (state === 'maximized') {
        this.menuLabels.forEach((label) => label.classList.add('visible'));
        this.maximizeIcon.style.display = 'none';
        this.minimizeIcon.style.display = 'inline-block';
        this.mainContainer.classList.add('shrink-main-on-max');
      } else {
        this.menuLabels.forEach((label) => label.classList.remove('visible'));
        this.maximizeIcon.style.display = 'inline-block';
        this.minimizeIcon.style.display = 'none';
        this.mainContainer.classList.add('shrink-main-on-min');
      }
    }
  }

  maximize() {
    if (this.menuLabels && this.maximizeIcon && this.minimizeIcon && this.mainContainer) {
      this.menuLabels.forEach((label) => label.classList.add('visible'));
      this.maximizeIcon.style.display = 'none';
      this.minimizeIcon.style.display = 'inline-block';
      this.mainContainer.classList.remove('shrink-main-on-min');
      this.mainContainer.classList.add('shrink-main-on-max');
      localStorage.setItem('menuState', 'maximized');
    }
  }

  minimize() {
    if (this.menuLabels && this.maximizeIcon && this.minimizeIcon && this.mainContainer) {
      this.menuLabels.forEach((label) => label.classList.remove('visible'));
      this.maximizeIcon.style.display = 'inline-block';
      this.minimizeIcon.style.display = 'none';
      this.mainContainer.classList.remove('shrink-main-on-max');
      this.mainContainer.classList.add('shrink-main-on-min');
      localStorage.setItem('menuState', 'minimized');
    }
  }
}
