import { jest } from "@jest/globals";
import { getReports } from "./reportEngine.js";
jest.setTimeout(10000);
describe("Report Engine",()=>{
test("Debe obtener un array desde Supabase", async()=>{
const reports=await getReports();
expect(Array.isArray(reports)).toBe(true);
expect(reports.length).toBeGreaterThan(0);
});
});
