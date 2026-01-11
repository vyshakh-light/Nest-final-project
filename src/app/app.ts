import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { Footer } from './component/footer/footer';
import { Banner } from './component/banner/banner';
import { Carousal } from './component/carousal/carousal';
import { Home } from './pages/home/home';
import { About } from "./pages/about/about";
import { Contact } from './pages/contact/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  Footer, Navbar,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('finalproject');
}
