<?php
if (!defined("ABSPATH")) {
  exit;
}

function rhino_rides_assets() {
  wp_enqueue_style(
    "rhino-fonts",
    "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Oswald:wght@500;600;700&display=swap",
    array(),
    null
  );
  wp_enqueue_style(
    "rhino-theme",
    get_template_directory_uri() . "/assets/theme.css",
    array("rhino-fonts"),
    "1.0.0"
  );
  wp_enqueue_style(
    "rhino-wp",
    get_template_directory_uri() . "/assets/wp.css",
    array("rhino-theme"),
    "1.0.0"
  );
  wp_enqueue_script(
    "rhino-theme",
    get_template_directory_uri() . "/assets/theme.js",
    array(),
    "1.0.0",
    true
  );
}
add_action("wp_enqueue_scripts", "rhino_rides_assets");

add_filter("show_admin_bar", "__return_false");
