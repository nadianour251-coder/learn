
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Course } from '../../models/course.model';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './course-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseCardComponent {
  course = input.required<Course>();
  selectCourse = output<Course>();

  onCardClick(): void {
    this.selectCourse.emit(this.course());
  }

  get levelClass(): string {
    const level = this.course().level;
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}
