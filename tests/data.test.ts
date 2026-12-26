import { cities, districts, zipCodes } from '../src/data';

test('uses the official names of districts', () => {
  expect(zipCodes['新竹縣']['峨眉鄉']).toEqual('315');
  expect(zipCodes['嘉義縣']['阿里山鄉']).toEqual('605');
});

test('every district has a zip code and every zip code has a district', () => {
  for (const city of cities) {
    expect(Object.keys(zipCodes[city]).sort()).toEqual([...districts[city]].sort());
    for (const district of districts[city]) expect(zipCodes[city][district]).toMatch(/^\d{3}$/);
  }
});
