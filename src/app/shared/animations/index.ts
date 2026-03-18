import {
    trigger,
    transition,
    style,
    animate,
    query,
    stagger,
    state,
    keyframes,
    group,
    animateChild
} from '@angular/animations';

// Fade in from bottom
export const fadeInUp = trigger('fadeInUp', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(24px)' }),
        animate('500ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
    ]),
    transition(':leave', [
        animate('300ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 0, transform: 'translateY(16px)' }))
    ])
]);

// Fade in from left
export const fadeInLeft = trigger('fadeInLeft', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-24px)' }),
        animate('500ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'translateX(0)' }))
    ])
]);

// Fade in from right
export const fadeInRight = trigger('fadeInRight', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateX(24px)' }),
        animate('500ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'translateX(0)' }))
    ])
]);

// Simple fade
export const fadeIn = trigger('fadeIn', [
    transition(':enter', [
        style({ opacity: 0 }),
        animate('400ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1 }))
    ]),
    transition(':leave', [
        animate('250ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 0 }))
    ])
]);

// Scale in (for modals, cards, etc.)
export const scaleIn = trigger('scaleIn', [
    transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.92)' }),
        animate('400ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'scale(1)' }))
    ]),
    transition(':leave', [
        animate('250ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 0, transform: 'scale(0.92)' }))
    ])
]);

// Stagger children animation
export const staggerList = trigger('staggerList', [
    transition('* => *', [
        query(':enter', [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            stagger('60ms', [
                animate('400ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
            ])
        ], { optional: true })
    ])
]);

// Slide in from top (for headers/navbars)
export const slideDown = trigger('slideDown', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-100%)' }),
        animate('500ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
    ])
]);

// Toast slide in from right
export const slideInRight = trigger('slideInRight', [
    transition(':enter', [
        style({ opacity: 0, transform: 'translateX(100%)' }),
        animate('400ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateX(0)' }))
    ]),
    transition(':leave', [
        animate('300ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 0, transform: 'translateX(100%)' }))
    ])
]);

// Dropdown open/close
export const dropdownAnimation = trigger('dropdown', [
    transition(':enter', [
        style({ opacity: 0, transform: 'scaleY(0.8) translateY(-8px)', transformOrigin: 'top right' }),
        animate('200ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1, transform: 'scaleY(1) translateY(0)' }))
    ]),
    transition(':leave', [
        animate('150ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 0, transform: 'scaleY(0.8) translateY(-8px)' }))
    ])
]);

// Backdrop fade
export const backdropFade = trigger('backdropFade', [
    transition(':enter', [
        style({ opacity: 0 }),
        animate('250ms ease-out', style({ opacity: 1 }))
    ]),
    transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0 }))
    ])
]);

// Modal content animation
export const modalContent = trigger('modalContent', [
    transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9) translateY(20px)' }),
        animate('350ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'scale(1) translateY(0)' }))
    ]),
    transition(':leave', [
        animate('200ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 0, transform: 'scale(0.95) translateY(10px)' }))
    ])
]);

// Pulse animation for loading
export const pulse = trigger('pulse', [
    transition(':enter', [
        animate('1.5s ease-in-out', keyframes([
            style({ opacity: 0.6, transform: 'scale(1)', offset: 0 }),
            style({ opacity: 1, transform: 'scale(1.05)', offset: 0.5 }),
            style({ opacity: 0.6, transform: 'scale(1)', offset: 1 }),
        ]))
    ])
]);

// Page transition
export const pageTransition = trigger('pageTransition', [
    transition(':enter', [
        style({ opacity: 0 }),
        group([
            animate('600ms cubic-bezier(0.35, 0, 0.25, 1)', style({ opacity: 1 })),
            query('@*', animateChild(), { optional: true })
        ])
    ])
]);

// Bounce in (for success states)
export const bounceIn = trigger('bounceIn', [
    transition(':enter', [
        animate('600ms cubic-bezier(0.35, 0, 0.25, 1)', keyframes([
            style({ opacity: 0, transform: 'scale(0.3)', offset: 0 }),
            style({ opacity: 1, transform: 'scale(1.05)', offset: 0.5 }),
            style({ transform: 'scale(0.95)', offset: 0.7 }),
            style({ transform: 'scale(1)', offset: 1 }),
        ]))
    ])
]);
