
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Course } from '../../models/course.model';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './course-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseDetailComponent {
  course = input.required<Course>();
  backToList = output<void>();

  onBackClick(): void {
    this.backToList.emit();
  }
}
