import {test} from 'node:test';import assert from 'node:assert/strict';import {validate} from '../controllers/tasks.js';
test('valid task defaults',()=>assert.equal(validate({title:' Study '}).title,'Study'));
test('blank title rejected',()=>assert.throws(()=>validate({title:' '})));
test('invalid priority rejected',()=>assert.throws(()=>validate({title:'Study',priority:'Urgent'})));
test('invalid status rejected',()=>assert.throws(()=>validate({title:'Study',status:'Other'})));
test('invalid date rejected',()=>assert.throws(()=>validate({title:'Study',dueDate:'2026-02-30'})));
