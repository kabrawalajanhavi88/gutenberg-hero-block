<?php
// This file is generated. Do not modify it manually.
return array(
	'hero-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/hero-block',
		'version' => '1.0.0',
		'title' => 'Hero Block',
		'category' => 'design',
		'icon' => 'cover-image',
		'description' => 'A customizable Hero section with heading, subtitle, button and background image.',
		'keywords' => array(
			'hero',
			'banner',
			'cover',
			'cta'
		),
		'textdomain' => 'hero-block',
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'heading' => array(
				'type' => 'string',
				'default' => 'Hero Heading'
			),
			'subtitle' => array(
				'type' => 'string',
				'default' => 'Write your subtitle here...'
			),
			'buttonText' => array(
				'type' => 'string',
				'default' => 'Learn More'
			),
			'buttonUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'backgroundImage' => array(
				'type' => 'string',
				'default' => ''
			),
			'textAlign' => array(
				'type' => 'string',
				'default' => 'center'
			),
			'overlayColor' => array(
				'type' => 'string',
				'default' => 'rgba(0,0,0,0.5)'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
