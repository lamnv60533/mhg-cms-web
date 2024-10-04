import academy from "../../fakedb/dashboard/academy";
import analytics from "../../fakedb/dashboard/analytics";
import crm from "../../fakedb/dashboard/crm";
import ecommerce from "../../fakedb/dashboard/ecommerce";
import metrics from "../../fakedb/dashboard/metrics";
import widgets from "../../fakedb/dashboard/widgets";
import mock from "../MockConfig";

// Define all mocks of dashboard
mock.onGet("/dashboard/analytics").reply(200, analytics);

mock.onGet("/dashboard/ecommerce").reply(200, ecommerce);

mock.onGet("/dashboard/crm").reply(200, crm);

mock.onGet("/dashboard/academy").reply(200, academy);

mock.onGet("/dashboard/metrics").reply(200, metrics);

mock.onGet("/dashboard/widgets").reply(200, widgets);
