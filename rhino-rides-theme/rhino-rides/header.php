<?php
if (!defined("ABSPATH")) {
  exit;
}
$asset = get_template_directory_uri();
$google = "https://www.google.com/maps/place/Rhino+Rides+Mobile+Auto+Detailing+and+Ceramic+Coating/@36.6959773,-76.3561943,17z/data=!4m6!3m5!1s0x60f6a362fa6c547b:0xec64e1c745ee041!8m2!3d36.695973!4d-76.3540056!16s%2Fg%2F11py_gsjkn?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo("charset"); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Rhino Rides Mobile Auto Detailing and Ceramic Coating in Chesapeake, VA. We come to you across Hampton Roads, every day 8 am to 8 pm. Call 757.276.1298.">
  <link rel="canonical" href="https://rhinoridesllc.com/">
  <meta property="og:title" content="Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides">
  <meta property="og:description" content="Veteran-owned mobile detailing and ceramic coating in Chesapeake, Virginia Beach, Norfolk, Portsmouth, and Hampton.">
  <meta property="og:url" content="https://rhinoridesllc.com/">
  <meta property="og:image" content="<?php echo esc_url($asset); ?>/assets/brand/logo-og.png">
  <title>Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides</title>
  <?php wp_head(); ?>
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"AutoDetailing","name":"Rhino Rides Mobile Auto Detailing and Ceramic Coating","url":"https://rhinoridesllc.com/","telephone":"+17572761298","address":{"@type":"PostalAddress","streetAddress":"2811 Number 10 Lane","addressLocality":"Chesapeake","addressRegion":"VA","postalCode":"23323","addressCountry":"US"},"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"08:00","closes":"20:00"},"areaServed":["Chesapeake","Virginia Beach","Norfolk","Portsmouth","Hampton"]}
  </script>
</head>
<body <?php body_class("min-h-screen bg-bg text-fg"); ?>>
<?php wp_body_open(); ?>
<div id="top">
<header class="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur">
  <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
    <a href="#top"><img src="<?php echo esc_url($asset); ?>/assets/brand/logo-mark.png" alt="Rhino Rides" class="h-[6.75rem] w-auto"></a>
    <nav class="hidden items-center gap-4 text-sm font-semibold lg:flex">
      <a href="#packages" class="text-muted hover:text-fg">Packages</a>
      <a href="#work" class="text-muted hover:text-fg">Work</a>
      <a href="#ceramic" class="text-muted hover:text-fg">Ceramic</a>
      <a href="#reviews" class="text-muted hover:text-fg">Reviews</a>
      <a href="#area" class="text-muted hover:text-fg">Service areas</a>
      <a href="#faq" class="text-muted hover:text-fg">FAQs</a>
      <a href="tel:+17572761298" class="inline-flex items-center gap-2 text-fg">757.276.1298</a>
      <a href="#packages" class="inline-flex min-h-11 items-center rounded-md bg-primary px-4 font-bold tracking-wide text-primary-ink uppercase">Book now</a>
    </nav>
    <button type="button" data-menu-button class="inline-flex size-11 items-center justify-center rounded-md border border-border lg:hidden" aria-expanded="false" aria-label="Open menu">
      <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
  </div>
  <nav data-menu hidden class="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden">
    <a href="#packages" class="min-h-11 py-2 font-semibold">Packages</a>
    <a href="#work" class="min-h-11 py-2 font-semibold">Work</a>
    <a href="#ceramic" class="min-h-11 py-2 font-semibold">Ceramic</a>
    <a href="#reviews" class="min-h-11 py-2 font-semibold">Reviews</a>
    <a href="#area" class="min-h-11 py-2 font-semibold">Service areas</a>
    <a href="#faq" class="min-h-11 py-2 font-semibold">FAQs</a>
    <a href="tel:+17572761298" class="min-h-11 py-2 font-semibold">757.276.1298</a>
    <a href="#packages" class="mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-primary font-bold tracking-wide text-primary-ink uppercase">Book now</a>
  </nav>
</header>
<main>
