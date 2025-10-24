import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { Course } from './models/course.model';
import { User } from './models/user.model';
import { CourseGeneratorService } from './services/course-generator.service';
import { CourseCardComponent } from './components/course-card/course-card.component';
import { CourseDetailComponent } from './components/course-detail/course-detail.component';
import { SignUpModalComponent } from './components/sign-up-modal/sign-up-modal.component';
import { NotificationComponent } from './components/notification/notification.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CourseCardComponent, CourseDetailComponent, SignUpModalComponent, NotificationComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit {
  private courseGeneratorService = inject(CourseGeneratorService);

  courses = signal<Course[]>([]);
  selectedCourse = signal<Course | null>(null);
  isLoading = signal<boolean>(true);
  error = signal<string | null>(null);
  isSignUpModalOpen = signal<boolean>(false);
  notificationMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadCourses();
  }

  async loadCourses(): Promise<void> {
    this.isLoading.set(true);
    this.error.set(null);
    this.courses.set([]);
    try {
      const generatedCourses = await this.courseGeneratorService.generateCourses('Web Development');
      this.courses.set(generatedCourses);
    } catch (e: any) {
      this.error.set(e.message || 'An unknown error occurred.');
    } finally {
      this.isLoading.set(false);
    }
  }

  onSelectCourse(course: Course): void {
    this.selectedCourse.set(course);
  }

  onBackToList(): void {
    this.selectedCourse.set(null);
  }

  openSignUpModal(): void {
    this.isSignUpModalOpen.set(true);
  }

  closeSignUpModal(): void {
    this.isSignUpModalOpen.set(false);
  }

  handleAccountCreated(user: User): void {
    console.log('Account created for:', user);
    this.isSignUpModalOpen.set(false);
    this.showNotification('Account created successfully!');
  }

  showNotification(message: string): void {
    this.notificationMessage.set(message);
    setTimeout(() => {
      this.notificationMessage.set(null);
    }, 3000);
  }
}
