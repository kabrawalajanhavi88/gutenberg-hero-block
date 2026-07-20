/**
 * Registers the block using the metadata loaded from block.json.
 */

import { registerBlockType } from '@wordpress/blocks';

import './style.scss';
import './editor.scss';

import Edit from './edit';
import save from './save';

import metadata from './block.json';

registerBlockType(metadata.name, {
	edit: Edit,
	save,
});