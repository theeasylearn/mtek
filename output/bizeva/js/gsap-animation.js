(function ($) {
	"use strict";

	gsap.registerPlugin(ScrollTrigger, SplitText);
	gsap.config({
		nullTargetWarn: false,
		trialWarn: false
	});

	jQuery.fn.pbmit_is_bound = function(type) {
		if (this.data('events') !== undefined) {
			if (this.data('events')[type] === undefined || this.data('events')[type].length === 0) {
				return false;
			}
			return (-1 !== $.inArray(fn, this.data('events')[type]));
		} else {
			return false;
		}
	};

	/*----  Functions  ----*/
	function getpercentage(x, y, elm) { 
		elm.find('.pbmit-fid-inner').html(y + '/' + x);
		var cal = Math.round((y * 100) / x);
		return cal;
	}

	/*----  Sticky Header ----*/
	var pbmit_sticky_header = function () {
		if (jQuery('.pbmit-header-sticky-yes').length > 0) {
			var header_html = jQuery('#masthead .pbmit-main-header-area').html();
			jQuery('.pbmit-sticky-header').append(header_html);
			jQuery('.pbmit-sticky-header #menu-toggle').attr('id', 'menu-toggle2');
			jQuery('#menu-toggle2').on('click', function () {
				jQuery("#menu-toggle").trigger("click");
			});
			jQuery('.pbmit-sticky-header .main-navigation ul, .pbmit-sticky-header .main-navigation ul li, .pbmit-sticky-header .main-navigation ul li a').removeAttr('id');
			jQuery('.pbmit-sticky-header h1').each(function () {
				var thisele = jQuery(this);
				var thisele_class = jQuery(this).attr('class');
				thisele.replaceWith('<span class="' + thisele_class + '">' + jQuery(thisele).html() + '</span>');
			});

			// For infostack header
			if (jQuery('.pbmit-main-header-area').hasClass('pbmit-infostack-header')) {
				jQuery('.pbmit-sticky-header .pbmit-pre-header-wrapper').remove();
			}
		}
	};

	var pbmit_sticky_header_class = function () {
		var lastScroll = 0;
		var scrollThreshold = 5;   // ignore tiny jitter below this many px
		var stickyTrigger = 300;   // scroll position after which sticky shows on scroll-up
		var ticking = false;

		if (jQuery('#wpadminbar').length > 0) {
			jQuery('#masthead').addClass('pbmit-adminbar-exists');
		}

		var $stickyHeader = jQuery('#masthead .pbmit-sticky-header');

		function setStickyClass(shouldAdd) {
			// Only touch the DOM if the state actually needs to change
			if (shouldAdd && !$stickyHeader.hasClass('pbmit-fixed-header')) {
				$stickyHeader.addClass('pbmit-fixed-header');
			} else if (!shouldAdd && $stickyHeader.hasClass('pbmit-fixed-header')) {
				$stickyHeader.removeClass('pbmit-fixed-header');
			}
		}

		function updateHeader() {
			var scroll = jQuery(window).scrollTop();

			// Prevent negative/bounce scrolling values on mobile devices (iOS elastic bounce)
			if (scroll < 0) scroll = 0;

			// Calculate the actual scroll distance changed
			var scrollDifference = scroll - lastScroll;

			// Ignore tiny fluctuations (touch drag jitter / elastic bounce)
			if (Math.abs(scrollDifference) < scrollThreshold) {
				ticking = false;
				return;
			}

			if (scroll <= stickyTrigger) {
				// If we are above the trigger point, always clear the sticky header
				setStickyClass(false);
			} else if (scrollDifference > 0) {
				// Scrolling down → hide sticky immediately
				setStickyClass(false);
			} else if (scrollDifference < 0) {
				// Scrolling up → check if we are deep enough to show it
				if (scroll > stickyTrigger) {
					setStickyClass(true);
				}
			}

			// Update the position anchor
			lastScroll = scroll;
			ticking = false;
		}

		jQuery(window).on('scroll', function () {
			if (!ticking) {
				window.requestAnimationFrame(updateHeader);
				ticking = true;
			}
		});
	};

	var pbmit_toggleSidebar = function() {
		jQuery('#menu-toggle').on('click', function() {
			jQuery("body:not(.mega-menu-pbminfotech-top) .pbmit-navbar > div, body:not(.mega-menu-pbminfotech-top)").toggleClass("active");
		})
		if (jQuery('.pbmit-navbar > div > .closepanel').length == 0) {
			jQuery('.pbmit-navbar > div').append('<span class="closepanel"><svg class="qodef-svg--close qodef-m" xmlns="http://www.w3.org/2000/svg" width="20.163" height="20.163" viewBox="0 0 26.163 26.163"><rect width="36" height="1" transform="translate(0.707) rotate(45)"></rect><rect width="36" height="1" transform="translate(0 25.456) rotate(-45)"></rect></svg></span>');
			jQuery('.pbmit-navbar > div > .closepanel, .mega-menu-pbminfotech-top .nav-menu-toggle').on('click', function() {
				jQuery(".pbmit-navbar > div, body, .mega-menu-wrap").toggleClass("active");
			});
			return false;
		}
	}

	var pbmit_flotingbar = function() {
		jQuery('.pbmit-nav-menu-toggle').on('click', function() {
			jQuery("body .floting-bar-wrap").toggleClass("active");
		})
		if (jQuery('.floting-bar-wrap .closepanel').length == 0) {
			jQuery('.floting-bar-wrap').append('<span class="closepanel"><svg class="qodef-svg--close qodef-m" xmlns="http://www.w3.org/2000/svg" width="26.163" height="26.163" viewBox="0 0 26.163 26.163"><rect width="36" height="1" transform="translate(0.707) rotate(45)"></rect><rect width="36" height="1" transform="translate(0 25.456) rotate(-45)"></rect></svg></span>');
			jQuery('.floting-bar-wrap .closepanel').on('click', function() {
				jQuery(".floting-bar-wrap").toggleClass("active");
			});
			return false;
		}
	}

	var pbmit_navbar = function() {
		if (!jQuery('ul#pbmit-top-menu > li > a[href="#"]').pbmit_is_bound('click')) {
			jQuery('ul#pbmit-top-menu > li > a[href="#"]').on('click', function() { return false; });
		}
		jQuery('.pbmit-navbar li:has(ul)').append("<span class='sub-menu-toggle'><i class='pbmit-base-icon-angle-right'></i></span>");
		jQuery('.pbmit-navbar li').on('mouseover', function() {
			if (jQuery(this).children("ul").length == 1) {
				var parent = jQuery(this);
				var child_menu = jQuery(this).children("ul");
				if (jQuery(parent).offset().left + jQuery(parent).width() + jQuery(child_menu).width() > jQuery(window).width()) {
					jQuery(child_menu).addClass('pbmit-nav-left');
				} else {
					jQuery(child_menu).removeClass('pbmit-nav-left');
				}
			}
		});
		jQuery('.sub-menu-toggle').on('click', function() {
			if (jQuery(this).siblings('.sub-menu, .children').hasClass('show')) {
				jQuery(this).siblings('.sub-menu, .children').removeClass('show');
				jQuery('i', jQuery(this)).removeClass('pbmit-base-icon-up-open-big').addClass('pbmit-base-icon-angle-right');
			} else {
				jQuery(this).siblings('.sub-menu, .children').addClass('show');
				jQuery('i', jQuery(this)).removeClass('pbmit-base-icon-angle-right').addClass('pbmit-base-icon-up-open-big');
			}
			return false;
		});
		jQuery('.nav-menu-toggle').on('click', function() {
			jQuery('.pbmit-navbar ul.menu > li > a').on('click', function() {
				if (jQuery(this).attr('href') == '#' && jQuery(this).siblings('ul.sub-menu, ul.children').length > 0) {
					jQuery(this).siblings('.sub-menu-toggle').trigger('click');
					return false;
				}
			});
		})
	}

	/*----  Title Animation  ----*/
	function pbmit_title_animation() {
		ScrollTrigger.matchMedia({
			"(min-width: 1025px)": function() {
				var pbmit_var = jQuery('.pbmit-custom-heading, .pbmit-heading-subheading');
				if (!pbmit_var.length) {
					return;
				}
				const quotes = document.querySelectorAll(".pbmit-custom-heading .pbmit-title , .pbmit-heading-subheading .pbmit-title");
				quotes.forEach(quote => {
					var getclass = quote.closest('.pbmit-custom-heading ,.pbmit-heading-subheading').className;
					var animation = getclass.split('animation-');
					if (animation[1] == "style1") return
					//Reset if needed
					if (quote.animation) {
						quote.animation.progress(1).kill();
						quote.split.revert();
					}
					quote.split = new SplitText(quote, {
						type: "lines,words",
						linesClass: "split-line"
					});
					gsap.set(quote, { perspective: 400 });
					if (animation[1] == "style2") {
						gsap.set(quote.split.words, {
							opacity: 0,
							y: "90%",
							rotateX: "-40deg"
						});
					}
					if (animation[1] == "style3") {
						gsap.set(quote.split.words, {
							opacity: 0,
							x: "50"
						});
					}
					if (animation[1] == "style4") {
						gsap.set(quote.split.words, {
							opacity: 0,
						});
					}
					quote.animation = gsap.to(quote.split.words, {
						scrollTrigger: {
							trigger: quote,
							start: "top 90%",
						},
						x: "0",
						y: "0",
						rotateX: "0",
						opacity: 1,
						duration: 1,
						ease: Back.easeOut,
						stagger: .02
					});
				});
			},
		});
	}

	/*---- Tween Effect ----*/
	var pbmit_tween_effect = function() {
		if (jQuery(window).width() < 768) return;
		jQuery(window).on('scroll resize', function () {
			jQuery('.pbmit-tween-effect').each(function () {
			let $el = jQuery(this),
				rect = this.getBoundingClientRect(),
				inView = rect.top < window.innerHeight && rect.bottom > 0;
			if (!inView) return;
			let progress = 1 - (rect.top / window.innerHeight);
			progress = Math.max(0, Math.min(1, progress)); // Clamp 0–1
			const getVal = (attr) => parseFloat($el.data(attr)) || 0;
			let tx = getVal('x-start') + (getVal('x-end') - getVal('x-start')) * progress,
				ty = getVal('y-start') + (getVal('y-end') - getVal('y-start')) * progress,
				scale = getVal('scale-x-start') + (getVal('scale-x-end') - getVal('scale-x-start')) * progress,
				skewX = getVal('skew-x-start') + (getVal('skew-x-end') - getVal('skew-x-start')) * progress,
				skewY = getVal('skew-y-start') + (getVal('skew-y-end') - getVal('skew-y-start')) * progress,
				rotate = getVal('rotate-x-start') + (getVal('rotate-x-end') - getVal('rotate-x-start')) * progress;
			$el.css('transform', `translate(${tx}%, ${ty}%) scale(${scale}) skew(${skewX}deg, ${skewY}deg) rotate(${rotate}deg)`);
			});
		}).trigger('scroll');
	}

	/*---- Sortable ----*/
	var pbmit_sorting = function() {
		jQuery('.pbmit-sortable-yes:not(.pbmit-ajax-sortable-yes)').each(function() {
			var boxes = jQuery('.pbmit-element-posts-wrapper', this);
			var links = jQuery('.pbmit-sortable-list a', this);
			boxes.isotope({
				animationEngine: 'best-available',
				layoutMode: 'masonry',
				masonry: {
					horizontalOrder: true
				}
			});
			if( jQuery('body').hasClass('rtl') ){
				boxes.isotope({
					isOriginLeft: false,
					originLeft: false,
				});
			}
			links.on('click', function(e) {
				var selector = jQuery(this).data('sortby');
				if (selector != '*') {
					var selector = '.' + selector;
				}
				boxes.isotope({
					animationEngineString : 'best-available',
					filter: selector,
					itemSelector: '.pbmit-ele',
					layoutMode: 'masonry',
					masonry: {
						horizontalOrder: true
					}
				});
				if( jQuery('body').hasClass('rtl') ){
					boxes.isotope({
						isOriginLeft: false,
						originLeft: false,
					});
				}
				links.removeClass('pbmit-selected');
				jQuery(this).addClass('pbmit-selected');
				e.preventDefault();
			});
		});
	}

	/*---- Search Btn ----*/
	var pbmit_search_btn = function() {
		jQuery(function() {
			var search_form = jQuery(".pbmit-header-search-form");
			var search_field = jQuery('.pbmit-header-search-form .search-field');
			var $body = jQuery('body');
			jQuery(".pbmit-header-search-btn").on('click', function(e) {
				if (!search_form.hasClass('active')) {
					search_form.addClass('active');
					setTimeout(function() { search_field.get(0).focus(); }, 500);
				} else if (search_field.val() === '') {
					search_form.removeClass('active');
					search_field.get(0).focus();
				}
				e.preventDefault();
				return false;
			});
			jQuery(".pbmit-header-search-form .pbmit-search-overlay, .pbmit-header-search-form .pbmit-search-close").on('click', function (e) {
				$body.addClass('pbmit-search-animation-out');
				setTimeout(function () {
					$body.removeClass('pbmit-search-animation-out');
				}, 800);
				setTimeout(function () {
					search_form.removeClass('active');
				}, 800);
				e.preventDefault();
				return false;
			});
		});
	}

	/* ====================================== */
	/* Add Animation
	/* ====================================== */
	function add_animation(threshold = 0.2) {
		const reveals = document.querySelectorAll(".animation");

		const observer = new IntersectionObserver((entries, observer) => {
			entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add("loaded");

				// STOP observing → animation will NOT repeat
				observer.unobserve(entry.target);
			}
			});
		}, { threshold });

		reveals.forEach(el => observer.observe(el));
	}

	/* ====================================== */
	/* Service Style6
	/* ====================================== */
	var pbmit_service_style6 = function() {

		jQuery(".pbmit-element-service-style-6 .pbmit-service-style-6").eq(0).addClass('pbmit-active');
		jQuery(".pbmit-element-service-style-6 .pbmit-service-style-6").on("click", function() {
			if (jQuery(this).hasClass('pbmit-active')) return;
			var main_row = jQuery(this).closest('.pbmit-element-service-style-6');
			jQuery('.pbmit-service-style-6', main_row).removeClass('pbmit-active');
			jQuery(this).addClass('pbmit-active');
			setTimeout(function(){
				if (typeof ScrollTrigger !== "undefined") {
					ScrollTrigger.refresh();
				}
			}, 900);
		});
	}

	/* ====================================== */
	/* Testimonial Animation
	/* ====================================== */
	function pbmit_testimonial_animation() {

		if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

		ScrollTrigger.matchMedia({
			"(min-width: 992px)": function () {

			const main_sections = document.querySelectorAll('.pbmit-element-testimonial-style-5, .pbmit-element-testimonial-style-6');

			if (!main_sections.length) return;

			main_sections.forEach(style_section => {

				// kill old triggers
				ScrollTrigger.getAll().forEach(trigger => {
				if (trigger.trigger === style_section) {
					trigger.kill();
				}
				});

				const cards = style_section.querySelectorAll('.pbmit-testimonial-style-5, .pbmit-testimonial-style-6');

				if (cards.length < 2) return;

				const itemsToAnimate = Array.from(cards).slice(1).reverse();

				itemsToAnimate.forEach((item, index) => {
				gsap.set(item, {
					rotate: (index * 4) - 5,
					yPercent: 0,
					willChange: "transform"
				});
				});

				let tl = gsap.timeline({
				scrollTrigger: {
					trigger: style_section,
					start: "top 150px",
					end: () => "+=" + style_section.offsetHeight,
					scrub: 1.5,
					pin: true,
				}
				});

				itemsToAnimate.forEach((item, index) => {
				tl.to(item, {
					yPercent: -200,
					rotate: 0,
					ease: "power1.out"
				}, index * 0.4);
				});

			});
			}
		});
	}

	/* ====================================== */
	/* Video Animation
	/* ====================================== */
	function pbmit_video_animation() {

		if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

		const bg_video  = document.querySelector('.pbmit-bg-video');
		const video_btn = document.querySelector('.pbmit-video-toggle');

		if (video_btn && bg_video) {
			video_btn.addEventListener('click', () => {
				if (bg_video.paused) {
					bg_video.play();
					video_btn.innerHTML = '<i class="pbmit-base-icon-pause"></i>';
				} else {
					bg_video.pause();
					video_btn.innerHTML = '<i class="pbmit-base-icon-play-button"></i>';
				}
			});
		}

		ScrollTrigger.matchMedia({
			"(min-width: 576px)": function () {

				let sticky_video = document.querySelector(".pbmit-scroll-reveal-style-1 .pbmit-sticky-video");
				if (!sticky_video) return;

				let v_ani = gsap.timeline({
					scrollTrigger: {
						trigger: sticky_video,
						start: "top top",
						end: "+=100%",
						pin: true,
						scrub: 1,
						pinSpacing: true,
						anticipatePin: 1,
						invalidateOnRefresh: true
					}
				});

				// Default title position
				gsap.set(".pbmit-tween-title-one", { x: "-15vw" });
				gsap.set(".pbmit-tween-title-two", { x: "15vw" });

				v_ani.to(".pbmit-border-overlay-2", { borderWidth: "10vw", ease: "none" }, 0);
				v_ani.to(".pbmit-border-overlay-3", { borderWidth: "8vw", ease: "none" }, 0.3);
				v_ani.to(".pbmit-border-overlay-4", { borderWidth: "30vw", ease: "none" }, 0.6);

				v_ani.to(".pbmit-tween-title-one", { x: "-50vw", ease: "none" }, 0.2);
				v_ani.to(".pbmit-tween-title-two", { x: "50vw", ease: "none" }, 0.2);

				ScrollTrigger.refresh();
			}
		});
	}

	/* ====================================== */
	/* Horizontal Scroll Portfolio
	/* ====================================== */
	function pbmit_horizontal_scroll_portfolio() {
		ScrollTrigger.matchMedia({
			"(min-width:992px)": function() {
		
				const pbmit_elm = document.querySelector('.pbmit-element-portfolio-style-2');
				if (!pbmit_elm) return;

				const thisAnimWrap = pbmit_elm.querySelector('.pbmit-element-posts-wrapper');
				if (!thisAnimWrap) return;

				var getToValue = -(thisAnimWrap.scrollWidth - window.innerWidth) - 100;  
				let scrollTween = gsap.to(thisAnimWrap, {
					x: () => getToValue,
					ease: "none",
					scrollTrigger: {
						trigger: pbmit_elm,
						start: "top top+=80",
						end: () => "+=" + (thisAnimWrap.scrollWidth - window.innerWidth),
						pin: true,
						scrub: 2,
						anticipatePin: 1,
						invalidateOnRefresh: true
					}
				});

				const pbmproject = document.querySelectorAll('.pbmit-element-portfolio-style-2 .pbmit-image-wrap');
					pbmproject.forEach((section) => {				
					gsap.fromTo(section,
						{ xPercent: 0 },
						{
						xPercent: -2,
						ease: "none",
						scrollTrigger: {
							trigger: section,
							containerAnimation: scrollTween,
							start: "center 90%",
							end: "center 60%",
							scrub: 1
						}
						}
					);					
				});			
			}
		});
	}

	/* ====================================== */
	/* Active Hover
	/* ====================================== */
	var pbmit_active_hover = function() {
		var pbmit_var = jQuery('.pbmit-element-service-style-2 ,.pbmit-element-service-style-3 ,.pbmit-element-service-style-5, .pbmit-element-static-box-style-1');
		if (!pbmit_var.length) {
			return;
		}
		pbmit_var.each(function() {
			var pbmit_Class = '.pbmit-hover-inner li, .pbmit-service-style-2, .pbmit-static-box-style-1';
			jQuery(this)
				.find(pbmit_Class).first()
				.addClass('pbmit-active');
			jQuery(this)
				.find(pbmit_Class)
				.on('mouseover', function() {
					jQuery(this).addClass('pbmit-active').siblings().removeClass('pbmit-active');
				});
		});
	}

	/* ====================================== */
	/* Service Hover Slide
	/* ====================================== */
	var pbmit_service_hover_slide = function () {
		if (typeof Swiper !== 'undefined') {
			// Check if elements exist before initializing Swiper
			if (document.querySelector(".pbmit-element-service-style-5 .pbmit-hover-image, .pbmit-element-service-style-3 .pbmit-hover-image")) {
				var pbmit_service_hover = new Swiper(".pbmit-element-service-style-5 .pbmit-hover-image, .pbmit-element-service-style-3 .pbmit-hover-image", {
					speed: 6000,
					grabCursor: true,
					effect: "creative",
					creativeEffect: {
						prev: {
							translate: [0, "-100%", 0],
						},
						next: {
							translate: [0, "100%", 0],
						},
					},
				});
			}

			jQuery('.pbmit-main-hover-slider .swiper-hover-slide-nav li').on('mouseenter', function () {		
				var myIndex = jQuery(this).index();
				if (pbmit_service_hover && pbmit_service_hover.length) {
					pbmit_service_hover.forEach(function(swiper){
						swiper.slideTo(myIndex, 500);
					});
				}
			});
		}
	}

	/* ====================================== */
	/* Hover Slide
	/* ====================================== */
	var pbmit_hover_slide = function() {
		if (typeof Swiper !== 'undefined') {
			var pbmit_hover_slide = new Swiper(".pbmit-element-service-style-3 .pbmit-hover-image , .pbmit-element-service-style-5 .pbmit-hover-image", {
				grabCursor: true,
				allowTouchMove: false,
				effect: 'fade',
				mousewheel: false,
				slidesPerView: 1,
				spaceBetween: 0,
				speed: 800,
			});
			jQuery('.pbmit-main-hover-slider li').on('mouseover', function(e) {
				e.preventDefault();
				var hover_index = jQuery(this).index();
				pbmit_hover_slide.slideTo(hover_index, 500, false);
			});
		}
	}

	/* ====================================== */
	/* Smooth Parallax
	/* ====================================== */
	function pbmit_bg_image() {
		gsap.utils.toArray(".smooth-parallax").forEach(function(pbmit_bg_img_section) {
			gsap.fromTo(pbmit_bg_img_section, {
					backgroundPosition: "center 10%" }, {
					backgroundPosition: "center 100%",
					ease: "none",
					scrollTrigger: {
						trigger: pbmit_bg_img_section,
						start: "top 50%",
						end: "bottom 50%",
						scrub: 1
					}
				}
			);
		});
	}

	/* ====================================== */
	/* Pricingtable Switcher
	/* ====================================== */
	var pbmit_pricingtable_switcher = function () {
		var flt_monthly = document.getElementById("filt-monthly"),
			flt_yearly = document.getElementById("filt-yearly"),
			toggle_switch = document.getElementById("switcher"),
			// Select any element whose ID starts with "monthly" or "yearly"
			content_monthly = document.querySelectorAll('[id^="monthly"]'),
			content_yearly = document.querySelectorAll('[id^="yearly"]');

		if (!flt_monthly || !flt_yearly || !toggle_switch) return;

		function showMonthly() {
			toggle_switch.checked = false;
			flt_monthly.classList.add("toggler-active");
			flt_yearly.classList.remove("toggler-active");

			content_monthly.forEach(el => el.classList.remove("hide"));
			content_yearly.forEach(el => el.classList.add("hide"));
		}

		function showYearly() {
			toggle_switch.checked = true;
			flt_yearly.classList.add("toggler-active");
			flt_monthly.classList.remove("toggler-active");

			content_monthly.forEach(el => el.classList.add("hide"));
			content_yearly.forEach(el => el.classList.remove("hide"));
		}

		// Click listeners
		flt_monthly.addEventListener("click", showMonthly);
		flt_yearly.addEventListener("click", showYearly);

		toggle_switch.addEventListener("change", function () {
			if (toggle_switch.checked) showYearly();
			else showMonthly();
		});

		// Default state
		showMonthly();
	};

	/* ====================================== */
	/* Portfolio Stack Animation
	/* ====================================== */
	function pbmit_portfolio_stack_animation() {

		ScrollTrigger.matchMedia({
			"(min-width: 992px)": function () {

			const pbmit_section = document.querySelector(".pbmit-element-portfolio-style-3");
			if (!pbmit_section) return;

			const header_area   = pbmit_section.querySelector(".pbmit-ele-header-area");
			const pbmit_wrapper = pbmit_section.querySelector(".pbmit-element-posts-wrapper");
			if (!pbmit_wrapper) return;

			const moveDistance = pbmit_wrapper.scrollHeight - window.innerHeight;

			let pbmit_portfolio_move = gsap.timeline({
				scrollTrigger: {
				trigger: pbmit_section,
				start: "top top+=100",
				end: () => "+=" + moveDistance,
				pin: true,
				pinSpacing: false,
				scrub: 1.5,
				anticipatePin: 1,
				invalidateOnRefresh: true
				}
			});
			
			pbmit_portfolio_move.to(header_area, {
				y: 100,
				scale: 0.8,
				opacity: 0,
				duration: moveDistance
			}, 0);

			pbmit_portfolio_move.to(pbmit_wrapper, {
				y: -moveDistance,
				duration: moveDistance
			}, 0);

			}
		});

	}

	var pbmit_burger_menu = function() {
		if (jQuery('.pbmit-header-style-4').length > 0) {
			
			jQuery('.pbmit-header-style-4 .pbmit-header-overlay .main-navigation').clone().appendTo( '.pbmit-burger-menu-area-inner' ).insertBefore(".pbmit-burger-content");
			jQuery('.pbmit-burger-menu-area .main-navigation, .pbmit-burger-menu-area .main-navigation ul, .pbmit-burger-menu-area .main-navigation ul li, .pbmit-burger-menu-area .main-navigation ul li a').removeAttr('id');

			jQuery('.pbmit-burger-menu-area .main-navigation').removeClass('pbmit-navbar');
			jQuery('.pbmit-burger-menu-area .sub-menu-toggle').remove();

			jQuery('.pbmit-burger-menu-area ul.menu li:has(ul) > a').after("<span class='sub-menu-toggle'><i class='pbmit-base-icon-down-open-big'></i></span>");

			jQuery('.pbmit-burger-menu-area .sub-menu-toggle').on('click', function() {

				if (jQuery(this).siblings('.sub-menu, .children').css('display') == 'block'){			
					jQuery(this).siblings('.sub-menu, .children').slideUp();
					jQuery('i', jQuery(this)).removeClass('pbmit-base-icon-up-open-big').addClass('pbmit-base-icon-down-open-big');
				} else {
					jQuery(this).siblings('.sub-menu, .children').slideDown();
					jQuery('i', jQuery(this)).removeClass('pbmit-base-icon-down-open-big').addClass('pbmit-base-icon-up-open-big');
				}
				return false;
			});

			jQuery('.pbmit-burger-menu-link').click(function() {
				jQuery('.pbmit-burger-menu-area').addClass('show');
			});
			jQuery('.pbmit-burger-menu-area .pbmit-closepanel').click(function() {
				jQuery('.pbmit-burger-menu-area').removeClass('show');			
			});

		}
	}

	function pbmit_pinned_lateral(){

		const leftContainer		= document.querySelector(".pbmit-element-pinned-lateral-style-1 .left-container");
		const tabs				= gsap.utils.toArray(".pbmit-element-pinned-lateral-style-1 .left-content li");
		const amount			= tabs.length;
		const rightElements		= document.querySelector(".pbmit-element-pinned-lateral-style-1 .right-content");
		let active				= 0;
		

		ScrollTrigger.matchMedia({
			"(max-width: 767px)": function () {
				tabs.forEach((tab, i) => {
					const span = tab.querySelector(".pbmit-element-pinned-lateral-style-1 .pbmit-highlight-text");

					if (span) {
						span.addEventListener("click", () => {
							const target = rightElements.children[i];
							if (target) {
								target.scrollIntoView({
									behavior: "smooth",
									block: "start"
								});
							}
						});
					}
				});
			},
			"(min-width: 768px)": function () {
				setupAnimation(false);
			}
		});

		function setupAnimation(small){
			let Pl_ele = gsap.timeline({
			scrollTrigger: {
					trigger: ".pbmit-element-pinned-lateral-style-1 .pbmit-element-posts-wrapper",
					start: "top top",
					end: "+=" + 100 * amount + "%",
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true,

					onEnter: function(self){
						tabs.forEach(tab => tab.classList.remove("pbmit-active"));
						let index = Math.round(self.progress * (amount - 1));
						
						tabs[index]?.classList.add("pbmit-active");
						active = index;
					},
					onUpdate: function(self){
						let progress = self.progress;
						let index = Math.round(progress * (amount - 1));

						if (active !== index) {						
							tabs[active]?.classList.remove("pbmit-active");
							tabs[index]?.classList.add("pbmit-active");
							active = index;
						}
					}
				}
			});

			Pl_ele.to(rightElements, {
				y: () =>
				window.innerHeight - rightElements.scrollHeight - (small ? leftContainer.clientHeight : 0),
				ease: "none",
				duration: 1
			});

			// Desktop click scroll
			tabs.forEach((tab, i) => {

				const span = tab.querySelector(".pbmit-element-pinned-lateral-style-1 .pbmit-highlight-text");
				const st = Pl_ele.scrollTrigger;

				if (span) {
					span.addEventListener("click", (e) => {
						e.preventDefault();

						let progress = i / (amount - 1);
						window.scrollTo({
							top: st.start + (st.end - st.start) * progress,
							behavior: "smooth"
						});
					});
				}
			});
			return () => {
				Pl_ele.kill();
			};
		}
	}

	var pbmit_portfolio_hover = function() {
		if (typeof Swiper !== 'undefined') {
			var pbmit_hover = new Swiper(".pbmit-element-portfolio-style-4 .pbmit-hover-image-faded", {
				speed: 6000,
				effect: 'fade',
			});
			var pbmit_desc_hover = new Swiper(".pbmit-element-portfolio-style-4 .pbmit-desc-faded", {
				speed: 6000,
				grabCursor: true,
				effect: "creative",
				creativeEffect: {
					prev: {
						translate: [0, "-100%", 0],
					},
					next: {
						translate: [0, "100%", 0],
					},
				},
			});
		}
		jQuery('.pbmit-element-portfolio-style-4 .pbmit-main-hover-faded li').hover(function(e) {
			e.preventDefault();
			var myindex = jQuery(this).index();
			pbmit_hover.slideTo(myindex, 1000, false);
			pbmit_desc_hover.slideTo(myindex, 1000, false);
		});
	}

	function pbmit_portfolio4_hover() {
		var pbmit_var = jQuery('.pbmit-element-portfolio-style-4');
		if (!pbmit_var.length) {
			return;
		}
		pbmit_var.each(function() {
			var pbmit_Class = '.pbmit-hover-inner li';
			jQuery(this)
				.find(pbmit_Class).first()
				.addClass('pbmit-active');
			jQuery(this)
				.find(pbmit_Class)
				.on('mouseover', function() {
					jQuery(this).addClass('pbmit-active').siblings().removeClass('pbmit-active');
				});
		});
	}

	function pbmit_img_animation() {
		const boxes = gsap.utils.toArray('.pbmit-animation-style1, .pbmit-animation-style2, .pbmit-animation-style3, .pbmit-animation-style4, .pbmit-animation-style5, .pbmit-animation-style6, .pbmit-animation-style7');
		boxes.forEach(imgstyle => {
			gsap.to(imgstyle, {
				scrollTrigger: {
					trigger: imgstyle,
					start: "top 70%",
					end: "bottom bottom",
					toggleClass: "active",
					once: true,
				}
			});
		});
	}

	function pbmit_image_move() {
		gsap.utils.toArray(".pbmit-animation-style8 img").forEach(function(style8) {
			gsap.fromTo(style8,
				{ y: 0 },
				{ y: -50,
					ease: "none",
					scrollTrigger: {
						trigger: style8,
						start: "top bottom",
						end: "bottom top",
						scrub: 1
					}
				}
			);
		});
	}

	function pbmit_portfolio5_scrolling() {

		if (!jQuery('.pbmit-element-portfolio-style-5').length) {
			return;
		}
		ScrollTrigger.matchMedia({
			"(min-width:1201px)": function () {

				const pbmit_main_section = document.querySelector('.pbmit-element-portfolio-style-5');
				const pbmit_sticky_section = pbmit_main_section.querySelector('.pbmit-main-wraper');
				const images = gsap.utils.toArray(
					'.pbmit-element-portfolio-style-5 .pbminfotech-img-wrapper:not(:last-child)'
				);
				const contentBoxes = gsap.utils.toArray(
					'.pbmit-element-portfolio-style-5 .pbminfotech-contant-box'
				);
				const pbm_number = document.querySelector('.pbmit-current');
				gsap.set(
					".pbmit-element-portfolio-style-5 .pbminfotech-img-wrapper",
					{ zIndex: (i, target, targets) => targets.length - i }
				);

				function setActive(index) {
					contentBoxes.forEach((box, i) => {
						box.classList.toggle('pbmit-active', i === index);
					});
				}

				function pbmu_update_Number(index) {

					if (!pbm_number) return;

					if (index >= contentBoxes.length) {
						index = contentBoxes.length - 1;
					}

					let newNumber = String(index + 1).padStart(2, '0');

					if (pbm_number.textContent === newNumber) return;

					gsap.to(pbm_number, {
						rotationX: 90,
						opacity: 0,
						duration: 0.2,
						onComplete: () => {
							pbm_number.textContent = newNumber;

							gsap.fromTo(pbm_number,
								{ rotationX: -90, opacity: 0 },
								{ rotationX: 0, opacity: 1, duration: 0.3 }
							);
						}
					});
				}

				setActive(0);
				pbmu_update_Number(0);

				images.forEach((image, i) => {

					gsap.timeline({
						scrollTrigger: {
							trigger: pbmit_main_section,
							start: () => "top -" + (pbmit_sticky_section.offsetHeight * i),
							end: () => "+=" + pbmit_sticky_section.offsetHeight,
							scrub: 1.3,
							invalidateOnRefresh: true,

							onUpdate: self => {

								let index;

								if (self.progress > 0) {
									index = i + 1;
								} else {
									index = i;
								}
								if (index >= contentBoxes.length) {
									index = contentBoxes.length - 1;
								}
								setActive(index);
								pbmu_update_Number(index);
							}
						}
					})
					.fromTo(
						image,
						{ height: "100%" },
						{ height: "0%", ease: "none" }
					);
				});		
				ScrollTrigger.create({
					trigger: pbmit_main_section,
					pin: pbmit_sticky_section,
					start: "top -80px",
					end: () => "+=" + (images.length * pbmit_sticky_section.offsetHeight),
					invalidateOnRefresh: true,
					pinSpacing: true,
					anticipatePin: 1,
				});
			}
		});
	}

	function pbmit_container_move() {
		ScrollTrigger.matchMedia({
			"(min-width:768px)": function () {			
				gsap.utils.toArray(".pbmit-scroll-x-move").forEach(function(section) {
					gsap.fromTo(section,
						{ x: 0 },
						{
							x: 200,
							ease: "none",
							scrollTrigger: {
								trigger: section,
								start: "top bottom",
								end: "bottom top",
								scrub: 1
							}
						}
					);
				});
			}
		});			
	}

	function pbmit_stepbox() {

		ScrollTrigger.matchMedia({
			"(min-width:1025px)": function () {

				const pbm_sticky_section = document.querySelector(".pbmit-element-static-box-style-1");
				const pbm_cards = gsap.utils.toArray(".pbmit-ele-static-box");

				if (!pbm_sticky_section || pbm_cards.length < 2) return;

				const top_space = 120;
				const base_right = 300;

				pbm_cards.forEach((card, i) => {

					gsap.set(card, {
						zIndex: i + 1,
						clearProps: "transform"
					});

					if (i === 0) {
						gsap.set(card, { x: -100, y: 0 });
					} else {
						gsap.set(card, { y: window.innerHeight, x: 0 });
					}

				});

				let pbmit_timeline = gsap.timeline({
					scrollTrigger: {
						trigger: pbm_sticky_section,
						start: "top 100px",
						end: () => "+=" + (pbm_cards.length * window.innerHeight),
						scrub: 1.3,
						pin: true,
						pinSpacing: true,
						anticipatePin: 1,
						invalidateOnRefresh: true
					}
				});

				pbm_cards.forEach((card, i) => {

					if (i === 0) {

						pbmit_timeline.to(card, {
							x: base_right,
							ease: "none",
							duration: 1
						}, 0);

					} else {

						pbmit_timeline.to(card, {
							y: i * top_space,
							x: base_right - (i * top_space),
							ease: "none",
							duration: 1
						}, i);

					}
				});
			}
		});
	}

	var pbmit_video_popup = function() {
		jQuery('.pbmit-popup').on('click', function(event) {
			event.preventDefault();
			var href = jQuery(this).attr('href');
			var title = jQuery(this).attr('title');
			window.open(href, title, "width=600,height=500");
		});
	}

	/* ====================================== */
	/* Add Animation
	/* ====================================== */
	function add_animation(threshold = 0.2) {
		const reveals = document.querySelectorAll(".animation");

		const observer = new IntersectionObserver((entries, observer) => {
			entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add("loaded");

				// STOP observing → animation will NOT repeat
				observer.unobserve(entry.target);
			}
			});
		}, { 
			threshold: 0,
			rootMargin: "0px 0px -15% 0px"
		});

		reveals.forEach(el => observer.observe(el));
	}

	/* ====================================== */
	/* Video Player
	/* ====================================== */
	function pbmit_video_player(wrapperSelector = '.pbmit-video-player') {
		const players = document.querySelectorAll(wrapperSelector);

		players.forEach(player => {
			const playbutton = player.querySelector('.pbmit-playbutton');
			const video = player.querySelector('video');

			if (!playbutton || !video) return;

			// Button click
			playbutton.addEventListener('click', () => {
			if (video.paused) {
				video.play();
			} else {
				video.pause();
			}
			});

			video.addEventListener('play', () => {
			playbutton.classList.add('pbmit-playing');
			});

			video.addEventListener('pause', () => {
			playbutton.classList.remove('pbmit-playing');
			});

			video.addEventListener('ended', () => {
			playbutton.classList.remove('pbmit-playing');
			});
		});
	}

	/* ====================================== */
	/* Thia Sticky
	/* ====================================== */
	var pbmit_thia_sticky = function() {
		if(typeof jQuery.fn.theiaStickySidebar == "function"){
			jQuery('.pbmit-sticky-sidebar').theiaStickySidebar({
				additionalMarginTop: 100
			});
			jQuery('.pbmit-sticky-column').theiaStickySidebar({
				additionalMarginTop: 0
			});
		}
	}
	
	ScrollTrigger.matchMedia({
		"(max-width: 1200px)": function() {
			ScrollTrigger.getAll().forEach(t => t.kill());
		}
	});

	// on load
	jQuery(window).on('load', function(){
		pbmit_sticky_header();
		pbmit_sticky_header_class();
		pbmit_toggleSidebar();
		pbmit_navbar();
		pbmit_title_animation();
		pbmit_tween_effect();
		pbmit_sorting();
		pbmit_search_btn();
		pbmit_service_style6();
		pbmit_testimonial_animation();
		pbmit_video_animation();
		pbmit_horizontal_scroll_portfolio();
		pbmit_active_hover();
		pbmit_service_hover_slide();
		pbmit_hover_slide();
		pbmit_bg_image();
		pbmit_pricingtable_switcher();
		pbmit_portfolio_stack_animation();
		pbmit_burger_menu();
		pbmit_pinned_lateral();
		pbmit_portfolio_hover();
		pbmit_portfolio4_hover();
		pbmit_img_animation();
		pbmit_image_move();
		pbmit_portfolio5_scrolling();
		pbmit_container_move();
		pbmit_stepbox();
		pbmit_video_popup();
		add_animation();
		pbmit_video_player();
		pbmit_thia_sticky();
		
		gsap.delayedCall(1, () =>
			ScrollTrigger.getAll().forEach((t) => {
				t.refresh();
			})
		);
	});
})($);