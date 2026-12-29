<?php
get_header();
$asset = esc_url(get_template_directory_uri());
$google = "https://www.google.com/maps/place/Rhino+Rides+Mobile+Auto+Detailing+and+Ceramic+Coating/@36.6959773,-76.3561943,17z/data=!4m6!3m5!1s0x60f6a362fa6c547b:0xec64e1c745ee041!8m2!3d36.695973!4d-76.3540056!16s%2Fg%2F11py_gsjkn?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";
$star = '<svg class="size-4 fill-primary" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 14.8 8.7 21.4 9.6 16.6 14.2 17.8 20.8 12 17.6 6.2 20.8 7.4 14.2 2.6 9.6 9.2 8.7 12 2.6Z"/></svg>';
$work = array(
  array("toyota.webp", "Gray Toyota Highlander", "Exterior"),
  array("ram-blue.webp", "Blue Ram in the shop", "Exterior"),
  array("ram-red.webp", "Red Ram 1500", "Exterior"),
  array("f150.webp", "Black Ford F-150", "Exterior"),
  array("silverado.webp", "Black Chevrolet Silverado", "Exterior"),
  array("urus.webp", "Blue Lamborghini Urus", "Exterior"),
  array("volvo.webp", "Finished Volvo", "Exterior"),
  array("acura.webp", "Gray Acura", "Exterior"),
  array("ram-white.webp", "White Ram 1500", "Exterior"),
  array("corvette-silver.webp", "Silver Corvette", "Exterior"),
  array("corvette-black.webp", "Black Corvette", "Exterior"),
  array("lucid.webp", "Silver Lucid", "Exterior"),
  array("toyota-interior.webp", "Cleaned Toyota interior", "Interior"),
  array("explorer-interior.webp", "Cleaned Ford interior", "Interior"),
  array("ford-interior.webp", "Ford truck interior", "Interior"),
  array("subaru-front.webp", "Subaru front interior", "Interior"),
  array("subaru-rear.webp", "Subaru rear interior", "Interior"),
);
$areas = array(
  array("Chesapeake", "areas/chesapeake.jpg"),
  array("Virginia Beach", "areas/virginia-beach.webp"),
  array("Norfolk", "areas/norfolk.jpeg"),
  array("Portsmouth", "areas/portsmouth.jpeg"),
  array("Hampton", "areas/hampton.jpeg"),
  array("Portions of North Carolina", "areas/north-carolina.jpeg"),
);
$reviews = array(
  array("Amberlea", "Rhino Rides is simply the best! They left my car looking better than when I bought it. Wonderful family!"),
  array("Chris Carlough", "Curtis did a fantastic job and was able to remove the oxidation, tree sap, and stains on a white SUV to make her shine again. We'll definitely use Rhino Ride again."),
  array("Seth Moulton", "Absolutely phenomenal service, and a great person. Took the time too come help us out with a niche issue with a seat that wasn't even in it vehicle, and was beyond exceptional. Will absolutely be my first call for any auto detailing needs."),
  array("Jerell Willie", "Phenomenal experience complimented by signature service."),
  array("Ricardo Francois", "This company is it! I have tried others but I think I finally found my detailing crew. Thanks guys!!"),
  array("Rebecca Currall", "Rhino Rides does top notch work. Our mini van looks better than did when it can from the dealer. He is a real professional!"),
  array("Xavier Gotay", "I can’t recommend RhinoRides enough! I first noticed Curtis driving the big red Tesla Cybertruck, and I’m glad I reached out. Curtis and his team are true professionals who are passionate about what they do, and it shows in the quality of their work."),
  array("Curtis Evans", "Great service, very professional. I will definitely be using them again."),
);
$faqs = array(
  array("Where do you come to the car?", "Chesapeake, Virginia Beach, Norfolk, Portsmouth, Hampton, and portions of North Carolina. Home, work, or an apartment lot. Send the address when you book and we will confirm we can reach it."),
  array("How do I pick a vehicle size?", "Small is a sedan or coupe. Medium covers most two-row crossovers and smaller trucks. Large is a three-row SUV, full-size truck, or minivan. Extra large is a big van or heavy truck. Between sizes? Pick the closest one. We confirm before we start."),
  array("What does it cost?", "Armor Shine and Cabin Comfort start at $170. Rhino Reset, the full interior and exterior, starts at $290. Rhino Recharge ceramic coating starts at $790. The price on each card updates when you change the size."),
  array("We live near the water. What actually helps?", "Salt film, UV, and pollen sit on paint that lives outside. Armor Shine clears that film and leaves a sealant. Rhino Recharge is a 3-year ceramic coating, with a 7-year upgrade, so water beads off and the next wash is easier. It is not a force field. The car still needs a wash."),
  array("What about beach sand and pet hair?", "Cabin Comfort and Rhino Reset include a full interior clean. A heavy load of sand or pet hair takes longer and may add a charge. Tell us when you book so the time on the schedule is honest."),
  array("Do I have to wait around?", "No. A lot of people book it while they are on shift, at the yard, or home with the kids. Leave the car where we can work and a way to get the keys. Call 757.276.1298 if you would rather talk it through."),
  array("What if the weather turns?", "Exterior work needs a decent day. If the morning looks wrong for the job, we will call and move it. Or drop the car at our garage. We can shuttle you both ways, and the work does not have to wait on the sky."),
  array("Can I drop the car off?", "Yes. We have a garage. Drop it with us and we will shuttle you both ways."),
  array("When are you open?", "We take calls every day, 8 am to 8 pm. Right now, detailing is Saturdays and Sundays, 8 am to 8 pm."),
);
$ceramic = array(
  "Shields against dirt, bird droppings, tree sap, acid rain, and UV rays.",
  "Water beads and rolls off, taking dirt with it for easier cleaning.",
  "Our coatings last 3 to 7 years, providing long-term protection.",
  "Enhances paint’s reflective properties for a deep, glossy shine.",
  "Adds a hard layer that resists minor scratches and swirl marks.",
  "Withstands exposure to harsh chemicals and solvents.",
  "Prevents paint oxidation and fading.",
);
$packages = array(
  array("reset", "Rhino Reset", "Complete Interior & Exterior", "Bestseller! Semi-Annual Detail", "rhino-reset.jpg", array(290, 340, 390, 440), "The full reset families book a couple times a year. Inside and out, including the sand, the pollen, and the daily mess.", "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442766/new"),
  array("recharge", "Rhino Recharge", "Exterior Ceramic Coating", "", "rhino-recharge.jpg", array(790, 890, 1040, 1190), "For a car that sits outside in salt air and summer sun. A real ceramic coating, not a spray wax from a tunnel wash.", "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442767/new"),
  array("armor", "Armor Shine", "Exterior-Only", "", "armor-shine.jpg", array(170, 190, 210, 230), "The exterior when bridge-tunnel film, pine pollen, and bugs have dulled the paint.", "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442772/new"),
  array("cabin", "Cabin Comfort", "Interior-Only", "", "cabin-comfort.jpg", array(170, 190, 210, 230), "The cabin when it smells like the beach, the dog, or a week of school runs. Sand and heavy pet hair may cost extra.", "https://clienthub.getjobber.com/hubs/5549bd9a-e17f-46f7-89fb-8c076f23a4da/public/requests/5442779/new"),
);
?>
<section class="border-b border-border">
  <div class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
    <div class="min-w-0">
      <p class="text-sm font-semibold tracking-widest text-primary uppercase">Veteran owned · Hampton Roads</p>
      <h1 class="mt-3 max-w-xl font-display text-4xl leading-none tracking-tight uppercase sm:text-6xl">Mobile car detailing in Hampton Roads</h1>
      <p class="mt-5 max-w-md text-lg text-muted">Salt air, pine pollen, and beach sand do not wait for your day off. We come to the driveway while you are on shift, at the yard, or home with the kids.</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#packages" class="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase">Book now</a>
        <a href="#packages" class="inline-flex min-h-12 items-center justify-center rounded-md border border-border px-6 font-semibold">See the prices</a>
      </div>
      <p class="mt-4 text-sm text-muted">Detailed. Convenient. Professional.</p>
    </div>
    <img src="<?php echo $asset; ?>/assets/media/cybertruck.jpg" alt="Rhino Rides red Cybertruck" class="min-w-0 aspect-[16/10] w-full rounded-[var(--radius-card)] border border-border object-cover">
  </div>
</section>

<section class="border-b border-border">
  <ul class="mx-auto grid max-w-6xl gap-px bg-border sm:grid-cols-3">
    <li class="bg-bg px-4 py-5">
      <p class="font-display text-2xl tracking-wide uppercase">Excellent</p>
      <p class="mt-1 flex items-center gap-2 text-sm text-muted"><span class="inline-flex gap-0.5 text-primary" aria-label="5 stars"><?php echo str_repeat($star, 5); ?></span>161 Google reviews</p>
    </li>
    <li class="bg-bg px-4 py-5"><p class="font-display text-2xl tracking-wide uppercase">Veteran owned</p><p class="text-sm text-muted">Local, not a franchise</p></li>
    <li class="bg-bg px-4 py-5"><p class="font-display text-2xl tracking-wide uppercase">Every day</p><p class="text-sm text-muted">8 am to 8 pm</p></li>
  </ul>
</section>

<section id="process" class="scroll-mt-20 py-16">
  <div class="mx-auto max-w-6xl px-4">
    <h2 class="font-display text-4xl tracking-tight uppercase sm:text-5xl">How it works</h2>
    <p class="mt-3 max-w-xl text-muted">No wash line. No waiting room. No guessing what it costs.</p>
    <ol class="mt-8 grid gap-4 md:grid-cols-3">
      <li class="rounded-[var(--radius-card)] border border-border bg-surface p-5"><p class="font-display text-3xl text-primary">01</p><h3 class="mt-2 font-semibold">See the price, then book</h3><p class="mt-2 text-sm text-muted">Pick the package and the vehicle size. The number on the card is the number. No tunnel-wash menu, no surprise at the end.</p></li>
      <li class="rounded-[var(--radius-card)] border border-border bg-surface p-5"><p class="font-display text-3xl text-primary">02</p><h3 class="mt-2 font-semibold">We come to the car</h3><p class="mt-2 text-sm text-muted">Driveway, work lot, or apartment. You can be on shift, at the yard, or inside with the kids. Leave the keys where we can get them.</p></li>
      <li class="rounded-[var(--radius-card)] border border-border bg-surface p-5"><p class="font-display text-3xl text-primary">03</p><h3 class="mt-2 font-semibold">Handed back finished</h3><p class="mt-2 text-sm text-muted">Washed, clayed, and sealed by hand. Interiors get the sand, the vents, and the glass. Ceramic is a longer day, and we say so up front.</p></li>
    </ol>
  </div>
</section>

<section class="border-y border-border bg-surface py-16">
  <div class="mx-auto max-w-6xl px-4">
    <h2 class="font-display text-4xl tracking-tight uppercase sm:text-5xl">This climate is hard on a car</h2>
    <ul class="mt-8 grid gap-4 sm:grid-cols-2">
      <li class="rounded-[var(--radius-card)] border border-border bg-bg p-5"><h3 class="font-semibold">Salt film</h3><p class="mt-2 text-sm text-muted">If you cross the bridge-tunnels or park near the water, the paint hazes. A hand wash and a sealant take that film off before it etches.</p></li>
      <li class="rounded-[var(--radius-card)] border border-border bg-bg p-5"><h3 class="font-semibold">Pine pollen</h3><p class="mt-2 text-sm text-muted">Every spring the cars in Chesapeake and Virginia Beach turn yellow. It is acidic. Waiting until it rains is how it stains.</p></li>
      <li class="rounded-[var(--radius-card)] border border-border bg-bg p-5"><h3 class="font-semibold">Beach sand</h3><p class="mt-2 text-sm text-muted">Oceanfront, Sandbridge, the Outer Banks. It ends up in the carpet and the seat rails. Tell us if it is a beach week so we block enough time.</p></li>
      <li class="rounded-[var(--radius-card)] border border-border bg-bg p-5"><h3 class="font-semibold">A hot cabin</h3><p class="mt-2 text-sm text-muted">July in a closed car holds crumbs, dog hair, and that smell. Cabin Comfort is the interior. Rhino Reset does the whole vehicle.</p></li>
    </ul>
  </div>
</section>

<section id="packages" class="scroll-mt-20 py-16 md:py-20">
  <div class="mx-auto max-w-6xl px-4">
    <p class="text-sm font-semibold tracking-widest text-primary uppercase">Upfront pricing</p>
    <h2 class="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">Pick the size. See the price.</h2>
    <p class="mt-3 max-w-xl text-muted">One size for every package. Small is a sedan. Medium is most crossovers. Large is a three-row, a full-size truck, or a minivan. Extra large is a big van or heavy truck.</p>
    <div class="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Vehicle size">
      <?php
      $sizes = array("small" => "Small", "medium" => "Medium", "large" => "Large", "xl" => "Extra Large");
      $base = "min-h-12 rounded-md border px-3 text-sm font-semibold transition-colors duration-200 ";
      foreach ($sizes as $key => $label) :
        $on = $key === "small";
      ?>
      <button type="button" role="radio" data-size="<?php echo esc_attr($key); ?>" data-base="<?php echo esc_attr($base); ?>" aria-checked="<?php echo $on ? "true" : "false"; ?>" class="<?php echo esc_attr($base . ($on ? "border-primary bg-primary text-primary-ink" : "border-border bg-surface text-fg hover:border-primary")); ?>"><?php echo esc_html($label); ?></button>
      <?php endforeach; ?>
    </div>
    <div class="mt-10 grid gap-6 lg:grid-cols-2">
      <?php foreach ($packages as $pkg) :
        $prices = array("small" => $pkg[5][0], "medium" => $pkg[5][1], "large" => $pkg[5][2], "xl" => $pkg[5][3]);
      ?>
      <article id="<?php echo esc_attr($pkg[0]); ?>" class="relative flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-card)] border bg-surface <?php echo $pkg[3] ? "border-primary" : "border-border"; ?>">
        <?php if ($pkg[3]) : ?><p class="bg-primary px-4 py-2 text-center text-xs font-bold tracking-widest text-primary-ink uppercase">Our pick · <?php echo esc_html($pkg[3]); ?></p><?php endif; ?>
        <div class="flex flex-1 flex-col gap-4 p-5">
          <header>
            <h3 class="font-display text-3xl tracking-wide uppercase"><?php echo esc_html($pkg[1]); ?></h3>
            <p class="text-sm font-semibold tracking-wide text-primary uppercase"><?php echo esc_html($pkg[2]); ?></p>
          </header>
          <p class="text-sm text-muted"><?php echo esc_html($pkg[6]); ?></p>
          <p class="text-xs font-semibold tracking-widest text-muted uppercase">Starting at</p>
          <p class="font-display text-6xl leading-none text-primary" data-prices="<?php echo esc_attr(wp_json_encode($prices)); ?>">$<?php echo (int) $prices["small"]; ?></p>
          <p class="text-sm text-muted" data-size-note>for a small vehicle</p>
          <img src="<?php echo $asset; ?>/assets/media/<?php echo esc_attr($pkg[4]); ?>" alt="<?php echo esc_attr($pkg[1]); ?>: what’s included" class="w-full rounded-md border border-border">
          <a href="<?php echo esc_url($pkg[7]); ?>" target="_blank" rel="noopener noreferrer" class="mt-auto inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-4 text-sm font-bold tracking-wide text-primary-ink uppercase">Book <?php echo esc_html($pkg[1]); ?></a>
        </div>
      </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section id="ceramic" class="scroll-mt-20 border-y border-border bg-surface py-16">
  <div class="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
    <div class="min-w-0">
      <p class="text-sm font-semibold tracking-widest text-primary uppercase">If the car lives outside</p>
      <h2 class="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">What is ceramic coating?</h2>
      <p class="mt-4 text-muted">A hard layer on the paint. Around here it earns its keep against salt, UV, and the yellow dust that sticks every April.</p>
      <ul class="mt-6 space-y-3 text-sm">
        <?php foreach ($ceramic as $point) : ?>
        <li class="flex gap-2"><span class="mt-0.5 text-primary" aria-hidden="true">✶</span><span><?php echo esc_html($point); ?></span></li>
        <?php endforeach; ?>
      </ul>
      <a href="#recharge" class="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-5 font-bold tracking-wide text-primary-ink uppercase">See Rhino Recharge</a>
    </div>
    <img src="<?php echo $asset; ?>/assets/media/ceramic.jpg" alt="Ceramic coating being applied by hand" class="min-w-0 w-full rounded-[var(--radius-card)] border border-border object-cover">
  </div>
</section>

<section id="area" class="scroll-mt-20 py-16">
  <div class="mx-auto max-w-6xl px-4">
    <p class="text-sm font-semibold tracking-widest text-primary uppercase">Service areas</p>
    <h2 class="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">We roll across the water</h2>
    <p class="mt-3 max-w-xl text-muted">From Greenbrier and Great Bridge to the Oceanfront, Ghent, Olde Towne, and Phoebus. If you are over the line in North Carolina, ask. We already go.</p>
    <ul class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
      <?php foreach ($areas as $area) : ?>
      <li class="min-w-0">
        <img src="<?php echo $asset; ?>/assets/media/<?php echo esc_attr($area[1]); ?>" alt="<?php echo esc_attr($area[0]); ?>" class="aspect-[4/3] w-full rounded-[var(--radius-card)] border border-border object-cover">
        <p class="mt-2 text-sm font-semibold"><?php echo esc_html($area[0]); ?></p>
      </li>
      <?php endforeach; ?>
    </ul>
  </div>
</section>

<section id="work" class="scroll-mt-20 border-b border-border py-16" aria-roledescription="carousel" aria-label="Previous work">
  <div class="mx-auto max-w-6xl px-4">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold tracking-widest text-primary uppercase">The work</p>
        <h2 class="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">Cars we have already finished</h2>
      </div>
      <a href="<?php echo esc_url($google); ?>" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold underline decoration-primary">See them on Google</a>
    </div>
    <div data-gallery class="relative mt-8 overflow-hidden rounded-[var(--radius-card)] border border-border">
      <?php foreach ($work as $i => $photo) : ?>
      <img data-slide data-label="<?php echo esc_attr($photo[2]); ?>" src="<?php echo $asset; ?>/assets/media/work/<?php echo esc_attr($photo[0]); ?>" alt="<?php echo esc_attr($photo[1]); ?>" class="aspect-[16/10] w-full object-cover" <?php echo $i === 0 ? "" : "hidden"; ?>>
      <?php endforeach; ?>
      <p data-slide-label class="absolute bottom-0 left-0 bg-bg/80 px-3 py-2 text-sm font-semibold">Exterior</p>
      <button type="button" data-prev aria-label="Previous photo" class="absolute top-1/2 left-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-bg/80">‹</button>
      <button type="button" data-next aria-label="Next photo" class="absolute top-1/2 right-3 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-bg/80">›</button>
    </div>
    <div class="mt-4 flex items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2" role="tablist" aria-label="Photos">
        <?php foreach ($work as $i => $photo) : ?>
        <button type="button" role="tab" data-dot="<?php echo (int) $i; ?>" aria-selected="<?php echo $i === 0 ? "true" : "false"; ?>" aria-label="<?php echo esc_attr($photo[2]); ?>" class="size-2.5 rounded-full <?php echo $i === 0 ? "bg-primary" : "bg-border"; ?>"></button>
        <?php endforeach; ?>
      </div>
      <button type="button" data-pause class="text-sm font-semibold text-muted">Pause</button>
    </div>
  </div>
</section>

<section id="reviews" class="scroll-mt-20 border-t border-border bg-surface py-16">
  <div class="mx-auto max-w-6xl px-4">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-primary uppercase"><span aria-hidden="true"><?php echo $star; ?></span> Neighbors, not a script</p>
        <h2 class="mt-2 font-display text-4xl tracking-tight uppercase sm:text-5xl">Excellent on Google</h2>
        <p class="mt-2 flex items-center gap-2 text-sm text-muted"><span class="inline-flex gap-0.5 text-primary" aria-label="5 stars"><?php echo str_repeat($star, 5); ?></span> Based on 161 reviews</p>
      </div>
      <a href="<?php echo esc_url($google); ?>" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold underline decoration-primary">Read them on Google</a>
    </div>
    <ul class="mt-8 grid gap-4 md:grid-cols-2">
      <?php foreach ($reviews as $review) : ?>
      <li class="rounded-[var(--radius-card)] border border-border bg-bg p-5"><p class="text-sm"><?php echo esc_html($review[1]); ?></p><p class="mt-3 text-sm font-semibold"><?php echo esc_html($review[0]); ?></p></li>
      <?php endforeach; ?>
    </ul>
  </div>
</section>

<section id="faq" class="scroll-mt-20 py-16">
  <div class="mx-auto max-w-3xl px-4">
    <h2 class="font-display text-4xl tracking-tight uppercase sm:text-5xl">FAQs</h2>
    <div class="mt-8 divide-y divide-border border-y border-border">
      <?php foreach ($faqs as $item) : ?>
      <details class="py-4">
        <summary class="cursor-pointer font-semibold"><?php echo esc_html($item[0]); ?></summary>
        <p class="pt-2 text-sm text-muted"><?php echo esc_html($item[1]); ?></p>
      </details>
      <?php endforeach; ?>
    </div>
    <a href="#packages" class="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 font-bold tracking-wide text-primary-ink uppercase">Book now</a>
  </div>
</section>

<section id="story" class="scroll-mt-20 border-t border-border bg-surface py-16">
  <div class="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[1fr_180px]">
    <div class="min-w-0">
      <h2 class="font-display text-4xl tracking-tight uppercase sm:text-5xl">Our story</h2>
      <p class="mt-4 text-muted">Rhino Rides started in December 2021 as a veteran-owned mobile detailing business. Five years later, we're proud to serve drivers across Hampton Roads, right in their driveway or at our garage in Chesapeake.</p>
      <p class="mt-4 text-muted">With quality as our foundation, we remain steadfast in delivering exceptional detailing services, educating our customers on proper vehicle upkeep, and continuing to provide top-notch experiences.</p>
      <p class="mt-6 font-display text-4xl tracking-wide text-primary uppercase">Charge!</p>
    </div>
    <img src="<?php echo $asset; ?>/assets/media/areas/vet-owned.png" alt="Veteran Owned Small Business" class="mx-auto w-36">
  </div>
</section>
<?php
get_footer();
