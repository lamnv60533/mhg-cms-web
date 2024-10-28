import mock from "./apis/MockConfig";
import "./apis/index";

export * from "./fakedb/account";
mock.onAny().passThrough();
