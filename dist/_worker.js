var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// .svelte-kit/output/server/chunks/shared-warnings.js
function enable_verbose_errors() {
  verbose = true;
}
function throw_error(code, message, caller) {
  const error2 = /* @__PURE__ */ new Error(`${code}
${message}
https://svelte.dev/e/kit/${code}`);
  error2.name = "SvelteKit error";
  Error.captureStackTrace?.(error2, caller);
  throw error2;
}
var verbose;
var init_shared_warnings = __esm({
  ".svelte-kit/output/server/chunks/shared-warnings.js"() {
    verbose = false;
    __name(enable_verbose_errors, "enable_verbose_errors");
    __name(throw_error, "throw_error");
  }
});

// .svelte-kit/output/server/chunks/server-errors.js
function throw_error2(code, message, options2, caller) {
  const error2 = new Error(`${code}
${message}
https://svelte.dev/e/kit/${code}`, options2?.cause === void 0 ? void 0 : { cause: options2.cause });
  error2.name = "SvelteKit error";
  if (options2?.stackless) error2.stack = "";
  else Error.captureStackTrace?.(error2, caller);
  throw error2;
}
function capture_error(fn) {
  try {
    fn();
  } catch (error2) {
    return error2;
  }
}
function action_data_not_serializable(_values, options2) {
  throw_error2("action_data_not_serializable", _values?.path !== void 0 ? `Data returned from action inside \`${_values.id}\` is not serializable: ${_values.message} (\`${_values.path}\`)` : `Data returned from action inside \`${_values.id}\` is not serializable: ${_values.message}`, options2, action_data_not_serializable);
}
function action_default_with_named(_values, options2) {
  throw_error2("action_default_with_named", `When using named actions, the default action cannot be used. See the docs for more info: https://svelte.dev/docs/kit/form-actions#named-actions`, options2, action_default_with_named);
}
function action_name_reserved(_values, options2) {
  throw_error2("action_name_reserved", `Cannot use reserved action name \`default\``, options2, action_name_reserved);
}
function action_response_not_serializable(_values, options2) {
  throw_error2("action_response_not_serializable", `Data returned from action inside \`${_values.id}\` is not serializable. Form actions need to return plain objects or \`fail()\`. E.g. \`return { success: true }\` or \`return fail(400, { message: "invalid" });\``, options2, action_response_not_serializable);
}
function action_throw_fail(_values, options2) {
  throw_error2("action_throw_fail", `Cannot \`throw fail()\`. Use \`return fail()\``, options2, action_throw_fail);
}
function client_address_unsupported(_values, options2) {
  throw_error2("client_address_unsupported", `\`${_values.adapter}\` does not specify \`getClientAddress\`. Please raise an issue`, options2, client_address_unsupported);
}
function cookies_serialize_before_route(_values, options2) {
  throw_error2("cookies_serialize_before_route", `Cannot serialize cookies until after the route is determined`, options2, cookies_serialize_before_route);
}
function cookies_set_after_response(_values, options2) {
  throw_error2("cookies_set_after_response", `Cannot use \`cookies.set(...)\` after the response has been generated`, options2, cookies_set_after_response);
}
function csp_report_only_missing_report(_values, options2) {
  throw_error2("csp_report_only_missing_report", `\`content-security-policy-report-only\` must be specified with either the \`report-to\` or \`report-uri\` directives, or both`, options2, csp_report_only_missing_report);
}
function endpoint_invalid_response(_values, options2) {
  throw_error2("endpoint_invalid_response", `Invalid response from route \`${_values.path}\`: handler should return a \`Response\` object`, options2, endpoint_invalid_response);
}
function handle_error_hook_failed(_values, options2) {
  throw_error2("handle_error_hook_failed", `The \`handleError\` hook failed`, options2, handle_error_hook_failed);
}
function header_already_set(_values, options2) {
  throw_error2("header_already_set", `\`${_values.name}\` header is already set`, options2, header_already_set);
}
function load_fetch_cors(_values, options2) {
  throw_error2("load_fetch_cors", `CORS error: ${_values.reason} \`Access-Control-Allow-Origin\` header is present on the requested resource`, options2, load_fetch_cors);
}
function load_not_plain_object(_values, options2) {
  throw_error2("load_not_plain_object", `Data returned from \`load\` while rendering \`${_values.id}\` is not a plain object`, options2, load_not_plain_object);
}
function load_not_serializable(_values, options2) {
  throw_error2("load_not_serializable", `Data returned from \`load\` while rendering \`${_values.id}\` is not serializable: ${_values.message} (\`${_values.path}\`). If you need to serialize/deserialize custom types, use transport hooks: https://svelte.dev/docs/kit/hooks#transport.`, options2, load_not_serializable);
}
function load_promise_not_serializable(_values, options2) {
  throw_error2("load_promise_not_serializable", `Failed to serialize promise while rendering \`${_values.id}\``, options2, load_promise_not_serializable);
}
function load_response_header_not_serialized(_values, options2) {
  throw_error2("load_response_header_not_serialized", `Failed to get response header \`${_values.name}\` \u2014 it must be included by the \`filterSerializedResponseHeaders\` option: https://svelte.dev/docs/kit/hooks#handle (at \`${_values.id}\`)`, options2, load_response_header_not_serialized);
}
function prerender_actions(_values, options2) {
  throw_error2("prerender_actions", `Cannot prerender pages with actions`, options2, prerender_actions);
}
function prerender_endpoint_methods(_values, options2) {
  throw_error2("prerender_endpoint_methods", `Cannot prerender a \`+server\` file with ${_values.methods} or fallback handlers (\`${_values.id}\`)`, options2, prerender_endpoint_methods);
}
function prerender_endpoint_not_prerenderable(_values, options2) {
  throw_error2("prerender_endpoint_not_prerenderable", `\`${_values.id}\` is not prerenderable`, options2, prerender_endpoint_not_prerenderable);
}
function prerender_nonce(_values, options2) {
  throw_error2("prerender_nonce", `Cannot use prerendering if \`config.csp.mode === 'nonce'\``, options2, prerender_nonce);
}
function prerender_template_nonce(_values, options2) {
  throw_error2("prerender_template_nonce", `Cannot use prerendering if page template contains \`${_values.tag}\``, options2, prerender_template_nonce);
}
function server_api_unavailable(_values, options2) {
  throw_error2("server_api_unavailable", `Cannot call \`${_values.name}\` on the server`, options2, server_api_unavailable);
}
function set_headers_after_response(_values, options2) {
  throw_error2("set_headers_after_response", `Cannot use \`setHeaders(...)\` after the response has been generated`, options2, set_headers_after_response);
}
function set_headers_cookie(_values, options2) {
  throw_error2("set_headers_cookie", `Use \`event.cookies.set(name, value, options)\` instead of \`event.setHeaders\` to set cookies`, options2, set_headers_cookie);
}
function url_search_unavailable_prerender(_values, options2) {
  throw_error2("url_search_unavailable_prerender", `Cannot access \`url.${_values.property}\` on a page with prerendering enabled`, options2, url_search_unavailable_prerender);
}
var init_server_errors = __esm({
  ".svelte-kit/output/server/chunks/server-errors.js"() {
    __name(throw_error2, "throw_error");
    __name(capture_error, "capture_error");
    __name(action_data_not_serializable, "action_data_not_serializable");
    __name(action_default_with_named, "action_default_with_named");
    __name(action_name_reserved, "action_name_reserved");
    __name(action_response_not_serializable, "action_response_not_serializable");
    __name(action_throw_fail, "action_throw_fail");
    __name(client_address_unsupported, "client_address_unsupported");
    __name(cookies_serialize_before_route, "cookies_serialize_before_route");
    __name(cookies_set_after_response, "cookies_set_after_response");
    __name(csp_report_only_missing_report, "csp_report_only_missing_report");
    __name(endpoint_invalid_response, "endpoint_invalid_response");
    __name(handle_error_hook_failed, "handle_error_hook_failed");
    __name(header_already_set, "header_already_set");
    __name(load_fetch_cors, "load_fetch_cors");
    __name(load_not_plain_object, "load_not_plain_object");
    __name(load_not_serializable, "load_not_serializable");
    __name(load_promise_not_serializable, "load_promise_not_serializable");
    __name(load_response_header_not_serialized, "load_response_header_not_serialized");
    __name(prerender_actions, "prerender_actions");
    __name(prerender_endpoint_methods, "prerender_endpoint_methods");
    __name(prerender_endpoint_not_prerenderable, "prerender_endpoint_not_prerenderable");
    __name(prerender_nonce, "prerender_nonce");
    __name(prerender_template_nonce, "prerender_template_nonce");
    __name(server_api_unavailable, "server_api_unavailable");
    __name(set_headers_after_response, "set_headers_after_response");
    __name(set_headers_cookie, "set_headers_cookie");
    __name(url_search_unavailable_prerender, "url_search_unavailable_prerender");
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/shared.js
var HttpError, HandledHttpError, Redirect, SvelteKitError, ActionFailure, ValidationError;
var init_shared = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/shared.js"() {
    HttpError = class {
      static {
        __name(this, "HttpError");
      }
      /**
       * @param {App.Error} error
       */
      constructor(error2) {
        this.status = error2.status;
        this.body = error2;
      }
      toString() {
        return JSON.stringify(this.body);
      }
    };
    HandledHttpError = class extends HttpError {
      static {
        __name(this, "HandledHttpError");
      }
    };
    Redirect = class {
      static {
        __name(this, "Redirect");
      }
      /**
       * @param {300 | 301 | 302 | 303 | 304 | 305 | 306 | 307 | 308} status
       * @param {string} location
       */
      constructor(status, location) {
        try {
          new Headers({ location });
        } catch {
          throw new Error(
            `Invalid redirect location ${JSON.stringify(location)}: this string contains characters that cannot be used in HTTP headers`
          );
        }
        this.status = status;
        this.location = location;
      }
    };
    SvelteKitError = class extends Error {
      static {
        __name(this, "SvelteKitError");
      }
      /**
       * @param {number} status
       * @param {string} text
       * @param {string} message
       */
      constructor(status, text2, message) {
        super(message);
        this.status = status;
        this.text = text2;
      }
    };
    ActionFailure = class {
      static {
        __name(this, "ActionFailure");
      }
      /**
       * @param {number} status
       * @param {T} data
       */
      constructor(status, data) {
        this.status = status;
        this.data = data;
      }
    };
    ValidationError = class extends Error {
      static {
        __name(this, "ValidationError");
      }
      /**
       * @param {StandardSchemaV1.Issue[]} issues
       */
      constructor(issues) {
        super("Validation failed");
        this.name = "ValidationError";
        this.issues = issues;
      }
    };
  }
});

// node_modules/esm-env/true.js
var true_default;
var init_true = __esm({
  "node_modules/esm-env/true.js"() {
    true_default = true;
  }
});

// node_modules/esm-env/dev-fallback.js
var node_env, dev_fallback_default;
var init_dev_fallback = __esm({
  "node_modules/esm-env/dev-fallback.js"() {
    node_env = "production";
    dev_fallback_default = node_env && !node_env.toLowerCase().startsWith("prod");
  }
});

// node_modules/esm-env/false.js
var init_false = __esm({
  "node_modules/esm-env/false.js"() {
  }
});

// node_modules/esm-env/index.js
var init_esm_env = __esm({
  "node_modules/esm-env/index.js"() {
    init_true();
    init_dev_fallback();
    init_false();
  }
});

// node_modules/@sveltejs/kit/src/pathname.js
var init_pathname = __esm({
  "node_modules/@sveltejs/kit/src/pathname.js"() {
  }
});

// node_modules/@sveltejs/kit/src/constants.js
var MUTATIVE_METHODS, BODY_DEPENDENT_METHODS, SRC_ROOT, IN_WEBCONTAINER;
var init_constants = __esm({
  "node_modules/@sveltejs/kit/src/constants.js"() {
    MUTATIVE_METHODS = ["POST", "PUT", "PATCH", "DELETE"];
    BODY_DEPENDENT_METHODS = [...MUTATIVE_METHODS, "QUERY"];
    SRC_ROOT = import.meta.dirname;
    IN_WEBCONTAINER = !!globalThis.process?.versions?.webcontainer;
  }
});

// node_modules/@sveltejs/kit/src/messages/internal/server.js
var init_server = __esm({
  "node_modules/@sveltejs/kit/src/messages/internal/server.js"() {
  }
});

// node_modules/@sveltejs/kit/src/messages/server-errors.js
var init_server_errors2 = __esm({
  "node_modules/@sveltejs/kit/src/messages/server-errors.js"() {
    init_server();
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/server/event.js
function with_request_store(store, fn) {
  try {
    sync_store = store;
    return als ? als.run(store, fn) : fn();
  } finally {
    if (!IN_WEBCONTAINER) {
      sync_store = null;
    }
  }
}
var sync_store, als;
var init_event = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/server/event.js"() {
    init_constants();
    init_server_errors2();
    sync_store = null;
    import("node:async_hooks").then((hooks2) => als = new hooks2.AsyncLocalStorage()).catch(() => {
    });
    __name(with_request_store, "with_request_store");
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/server/remote-functions.js
var init_remote_functions = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/server/remote-functions.js"() {
    init_server_errors2();
  }
});

// node_modules/@sveltejs/kit/src/telemetry.js
var noop_span, noop_span_context;
var init_telemetry = __esm({
  "node_modules/@sveltejs/kit/src/telemetry.js"() {
    noop_span = {
      spanContext() {
        return noop_span_context;
      },
      setAttribute() {
        return this;
      },
      setAttributes() {
        return this;
      },
      addEvent() {
        return this;
      },
      setStatus() {
        return this;
      },
      updateName() {
        return this;
      },
      end() {
        return this;
      },
      isRecording() {
        return false;
      },
      recordException() {
        return this;
      },
      addLink() {
        return this;
      },
      addLinks() {
        return this;
      }
    };
    noop_span_context = {
      traceId: "",
      spanId: "",
      traceFlags: 0
    };
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/server/telemetry.js
async function record_span({ name, attributes: attributes2, fn }) {
  if (otel === null) {
    return fn(noop_span);
  }
  const { SpanStatusCode, tracer } = await otel;
  return tracer.startActiveSpan(name, { attributes: attributes2 }, async (span) => {
    try {
      return await fn(span);
    } catch (error2) {
      if (error2 instanceof HttpError) {
        span.setAttributes({
          [`${name}.result.type`]: "known_error",
          [`${name}.result.status`]: error2.status,
          [`${name}.result.message`]: error2.body.message
        });
        if (error2.status >= 500) {
          span.recordException({
            name: "HttpError",
            message: error2.body.message
          });
          span.setStatus({
            code: SpanStatusCode.ERROR,
            message: error2.body.message
          });
        }
      } else if (error2 instanceof Redirect) {
        span.setAttributes({
          [`${name}.result.type`]: "redirect",
          [`${name}.result.status`]: error2.status,
          [`${name}.result.location`]: error2.location
        });
      } else if (error2 instanceof Error) {
        span.setAttributes({
          [`${name}.result.type`]: "unknown_error"
        });
        span.recordException({
          name: error2.name,
          message: error2.message,
          // conditional so this compiles under consumers' `exactOptionalPropertyTypes`
          ...error2.stack !== void 0 && { stack: error2.stack }
        });
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error2.message
        });
      } else {
        span.setAttributes({
          [`${name}.result.type`]: "unknown_error"
        });
        span.setStatus({ code: SpanStatusCode.ERROR });
      }
      throw error2;
    } finally {
      span.end();
    }
  });
}
var otel;
var init_telemetry2 = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/server/telemetry.js"() {
    init_shared();
    init_telemetry();
    init_server_errors2();
    otel = null;
    __name(record_span, "record_span");
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/server/index.js
function merge_tracing(event_like, current) {
  return {
    ...event_like,
    tracing: {
      ...event_like.tracing,
      current
    }
  };
}
var init_server2 = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/server/index.js"() {
    init_event();
    init_event();
    init_remote_functions();
    init_telemetry2();
    init_shared();
    __name(merge_tracing, "merge_tracing");
  }
});

// node_modules/@sveltejs/kit/src/messages/internal/shared.js
function throw_error4(code, message, caller) {
  const error2 = new Error(`${code}
${message}
https://svelte.dev/e/kit/${code}`);
  error2.name = "SvelteKit error";
  Error.captureStackTrace?.(error2, caller);
  throw error2;
}
var verbose2, bold, normal;
var init_shared2 = __esm({
  "node_modules/@sveltejs/kit/src/messages/internal/shared.js"() {
    verbose2 = false;
    bold = "font-weight: bold";
    normal = "font-weight: normal";
    __name(throw_error4, "throw_error");
  }
});

// node_modules/@sveltejs/kit/src/messages/shared-errors.js
function invalid_error_status(_values) {
  if (dev_fallback_default || !true_default && verbose2) {
    throw_error4("invalid_error_status", `HTTP error status codes must be between 400 and 599 \u2014 ${_values.status} is invalid`, invalid_error_status);
  }
  throw new Error("https://svelte.dev/e/kit/invalid_error_status");
}
var init_shared_errors = __esm({
  "node_modules/@sveltejs/kit/src/messages/shared-errors.js"() {
    init_esm_env();
    init_shared2();
    __name(invalid_error_status, "invalid_error_status");
  }
});

// node_modules/@sveltejs/kit/src/utils/url.js
var internal;
var init_url = __esm({
  "node_modules/@sveltejs/kit/src/utils/url.js"() {
    init_esm_env();
    init_shared_errors();
    init_server_errors2();
    internal = new URL("a://");
  }
});

// node_modules/@sveltejs/kit/src/exports/url.js
var init_url2 = __esm({
  "node_modules/@sveltejs/kit/src/exports/url.js"() {
    init_server2();
    init_url();
    init_shared_errors();
  }
});

// node_modules/@sveltejs/kit/src/messages/shared-warnings.js
function error_body_deprecated(_values) {
  if (dev_fallback_default) {
    console.warn(
      `%c[sveltekit] ${"error_body_deprecated"}
%c${`Passing an \`App.Error\` body as the second argument is deprecated \u2014 pass the \`message\` as the second argument, and any additional properties as the third`}
https://svelte.dev/e/kit/${"error_body_deprecated"}`,
      bold,
      normal
    );
  } else {
    console.warn("https://svelte.dev/e/kit/error_body_deprecated");
  }
}
var init_shared_warnings2 = __esm({
  "node_modules/@sveltejs/kit/src/messages/shared-warnings.js"() {
    init_esm_env();
    init_shared2();
    __name(error_body_deprecated, "error_body_deprecated");
  }
});

// node_modules/@sveltejs/kit/src/version.js
var init_version = __esm({
  "node_modules/@sveltejs/kit/src/version.js"() {
  }
});

// node_modules/@sveltejs/kit/src/exports/index.js
function error(status, message, properties) {
  if ((!true_default || dev_fallback_default) && (isNaN(status) || status < 400 || status > 599)) {
    invalid_error_status({ status: String(status) });
  }
  if (message !== void 0 && typeof message !== "string") {
    if (dev_fallback_default) {
      error_body_deprecated();
    }
    ({ message, ...properties } = message);
  }
  throw new HttpError({ ...properties, status, message: message ?? `Error: ${status}` });
}
function isRedirect(e) {
  return e instanceof Redirect;
}
function json(data, init2) {
  const body = JSON.stringify(data);
  const headers2 = new Headers(init2?.headers);
  if (!headers2.has("content-length")) {
    headers2.set("content-length", text_encoder.encode(body).byteLength.toString());
  }
  if (!headers2.has("content-type")) {
    headers2.set("content-type", "application/json");
  }
  return new Response(body, {
    ...init2,
    headers: headers2
  });
}
function text(body, init2) {
  const headers2 = new Headers(init2?.headers);
  if (!headers2.has("content-length")) {
    const encoded = text_encoder.encode(body);
    headers2.set("content-length", encoded.byteLength.toString());
    return new Response(encoded, {
      ...init2,
      headers: headers2
    });
  }
  return new Response(body, {
    ...init2,
    headers: headers2
  });
}
var text_encoder;
var init_exports = __esm({
  "node_modules/@sveltejs/kit/src/exports/index.js"() {
    init_shared();
    init_esm_env();
    init_pathname();
    init_url2();
    init_shared_errors();
    init_shared_warnings2();
    init_version();
    text_encoder = new TextEncoder();
    __name(error, "error");
    __name(isRedirect, "isRedirect");
    __name(json, "json");
    __name(text, "text");
  }
});

// node_modules/@sveltejs/kit/src/exports/internal/index.js
var init_internal = __esm({
  "node_modules/@sveltejs/kit/src/exports/internal/index.js"() {
    init_server2();
  }
});

// node_modules/devalue/src/constants.js
var UNDEFINED, HOLE, NAN, POSITIVE_INFINITY, NEGATIVE_INFINITY, NEGATIVE_ZERO, SPARSE, MAX_ARRAY_LEN, MAX_ARRAY_INDEX;
var init_constants2 = __esm({
  "node_modules/devalue/src/constants.js"() {
    UNDEFINED = -1;
    HOLE = -2;
    NAN = -3;
    POSITIVE_INFINITY = -4;
    NEGATIVE_INFINITY = -5;
    NEGATIVE_ZERO = -6;
    SPARSE = -7;
    MAX_ARRAY_LEN = 2 ** 32 - 1;
    MAX_ARRAY_INDEX = MAX_ARRAY_LEN - 1;
  }
});

// node_modules/devalue/src/utils.js
function is_primitive(thing) {
  return thing === null || typeof thing !== "object" && typeof thing !== "function";
}
function is_plain_object(thing) {
  const proto = Object.getPrototypeOf(thing);
  return proto === Object.prototype || proto === null || Object.getPrototypeOf(proto) === null || Object.getOwnPropertyNames(proto).sort().join("\0") === object_proto_names;
}
function get_type(thing) {
  return Object.prototype.toString.call(thing).slice(8, -1);
}
function is_buffer(thing) {
  return typeof Buffer !== "undefined" && Buffer.isBuffer(thing);
}
function get_escaped_char(char) {
  switch (char) {
    case '"':
      return '\\"';
    case "<":
      return "\\u003C";
    case "\\":
      return "\\\\";
    case "\n":
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    case "\b":
      return "\\b";
    case "\f":
      return "\\f";
    case "\u2028":
      return "\\u2028";
    case "\u2029":
      return "\\u2029";
    default:
      return char < " " ? `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}` : "";
  }
}
function stringify_string(str) {
  let result = "";
  let last_pos = 0;
  const len = str.length;
  for (let i = 0; i < len; i += 1) {
    const char = str[i];
    const replacement = get_escaped_char(char);
    if (replacement) {
      result += str.slice(last_pos, i) + replacement;
      last_pos = i + 1;
    }
  }
  return `"${last_pos === 0 ? str : result + str.slice(last_pos)}"`;
}
function enumerable_symbols(object) {
  return Object.getOwnPropertySymbols(object).filter(
    (symbol2) => Object.getOwnPropertyDescriptor(object, symbol2).enumerable
  );
}
function stringify_key(key) {
  return is_identifier.test(key) ? "." + key : "[" + JSON.stringify(key) + "]";
}
function is_valid_array_index(n) {
  if (!Number.isInteger(n)) return false;
  if (n < 0) return false;
  if (n > MAX_ARRAY_INDEX) return false;
  return true;
}
function is_valid_array_len(n) {
  if (!Number.isInteger(n)) return false;
  if (n < 0) return false;
  if (n > MAX_ARRAY_LEN) return false;
  return true;
}
function is_valid_array_index_string(s2) {
  if (s2.length === 0) return false;
  if (s2.length > 1 && s2.charCodeAt(0) === 48) return false;
  for (let i = 0; i < s2.length; i++) {
    const c = s2.charCodeAt(i);
    if (c < 48 || c > 57) return false;
  }
  return is_valid_array_index(+s2);
}
function array_index_cut(keys) {
  for (var i = keys.length - 1; i >= 0; i--) {
    if (is_valid_array_index_string(keys[i])) {
      break;
    }
  }
  return i + 1;
}
function valid_array_indices(array2) {
  const keys = Object.keys(array2);
  keys.length = array_index_cut(keys);
  return keys;
}
var escaped, DevalueError, object_proto_names, is_identifier;
var init_utils = __esm({
  "node_modules/devalue/src/utils.js"() {
    init_constants2();
    escaped = {
      "<": "\\u003C",
      "\\": "\\\\",
      "\b": "\\b",
      "\f": "\\f",
      "\n": "\\n",
      "\r": "\\r",
      "	": "\\t",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029"
    };
    DevalueError = class extends Error {
      static {
        __name(this, "DevalueError");
      }
      /**
       * @param {string} message
       * @param {string[]} keys
       * @param {any} [value] - The value that failed to be serialized
       * @param {any} [root] - The root value being serialized
       */
      constructor(message, keys, value, root) {
        super(message);
        this.name = "DevalueError";
        this.path = keys.join("");
        this.value = value;
        this.root = root;
      }
    };
    __name(is_primitive, "is_primitive");
    object_proto_names = /* @__PURE__ */ Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
    __name(is_plain_object, "is_plain_object");
    __name(get_type, "get_type");
    __name(is_buffer, "is_buffer");
    __name(get_escaped_char, "get_escaped_char");
    __name(stringify_string, "stringify_string");
    __name(enumerable_symbols, "enumerable_symbols");
    is_identifier = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
    __name(stringify_key, "stringify_key");
    __name(is_valid_array_index, "is_valid_array_index");
    __name(is_valid_array_len, "is_valid_array_len");
    __name(is_valid_array_index_string, "is_valid_array_index_string");
    __name(array_index_cut, "array_index_cut");
    __name(valid_array_indices, "valid_array_indices");
  }
});

// node_modules/devalue/src/uneval.js
function uneval(value, replacer) {
  const counts = /* @__PURE__ */ new Map();
  const keys = [];
  const custom = /* @__PURE__ */ new Map();
  let primitives;
  function stringify_cached_primitive(thing) {
    if (typeof thing === "string" && thing.length >= MIN_STRING_LENGTH || typeof thing === "bigint") {
      primitives ??= /* @__PURE__ */ new Map();
      let literal = primitives.get(thing);
      if (literal === void 0) {
        literal = stringify_primitive(thing);
        primitives.set(thing, literal);
      }
      return literal;
    }
    return stringify_primitive(thing);
  }
  __name(stringify_cached_primitive, "stringify_cached_primitive");
  function walk(thing) {
    if (!is_primitive(thing)) {
      if (counts.has(thing)) {
        counts.set(thing, counts.get(thing) + 1);
        return;
      }
      counts.set(thing, 1);
      if (replacer) {
        const str2 = replacer(thing, (value2) => uneval(value2, replacer));
        if (typeof str2 === "string") {
          custom.set(thing, str2);
          return;
        }
      }
      if (typeof thing === "function") {
        throw new DevalueError(`Cannot stringify a function`, keys, thing, value);
      }
      const type = get_type(thing);
      switch (type) {
        case "BigInt":
        case "String":
          walk(thing.valueOf());
          return;
        case "Number":
        case "Boolean":
        case "Date":
        case "RegExp":
        case "URL":
        case "URLSearchParams":
          return;
        case "Array":
          for (const i of valid_array_indices(thing)) {
            keys.push(`[${i}]`);
            walk(thing[i]);
            keys.pop();
          }
          break;
        case "Set":
          Array.from(thing).forEach(walk);
          break;
        case "Map":
          for (const [key, value2] of thing) {
            keys.push(`.get(${is_primitive(key) ? stringify_cached_primitive(key) : "..."})`);
            walk(key);
            walk(value2);
            keys.pop();
          }
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Float16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
        case "DataView":
          if (!is_buffer(thing)) walk(thing.buffer);
          return;
        case "ArrayBuffer":
          return;
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          return;
        default:
          if (!is_plain_object(thing)) {
            throw new DevalueError(`Cannot stringify arbitrary non-POJOs`, keys, thing, value);
          }
          if (enumerable_symbols(thing).length > 0) {
            throw new DevalueError(`Cannot stringify POJOs with symbolic keys`, keys, thing, value);
          }
          for (const key of Object.keys(thing)) {
            if (key === "__proto__") {
              throw new DevalueError(
                `Cannot stringify objects with __proto__ keys`,
                keys,
                thing,
                value
              );
            }
            keys.push(stringify_key(key));
            walk(thing[key]);
            keys.pop();
          }
      }
    } else if (typeof thing === "symbol") {
      throw new DevalueError(`Cannot stringify a Symbol primitive`, keys, thing, value);
    } else if (typeof thing === "string" && thing.length >= MIN_STRING_LENGTH || typeof thing === "bigint") {
      counts.set(thing, (counts.get(thing) || 0) + 1);
    }
  }
  __name(walk, "walk");
  walk(value);
  const names = /* @__PURE__ */ new Map();
  const repeated = [];
  counts.forEach((count, thing) => {
    if (count > 1) repeated.push([thing, count]);
  });
  repeated.sort((a, b) => b[1] - a[1]).forEach(([thing, count]) => {
    const name = get_name(names.size);
    if (is_primitive(thing)) {
      const length = stringify_cached_primitive(thing).length;
      if (length * count <= length + (count + 1) * name.length + 25) return;
    }
    names.set(thing, name);
  });
  function stringify4(thing) {
    if (names.has(thing)) {
      return names.get(thing);
    }
    if (is_primitive(thing)) {
      return stringify_primitive(thing);
    }
    if (custom.has(thing)) {
      return custom.get(thing);
    }
    const type = get_type(thing);
    switch (type) {
      case "Number":
      case "String":
      case "Boolean":
      case "BigInt":
        return `Object(${stringify4(thing.valueOf())})`;
      case "RegExp":
        const { source, flags } = thing;
        return flags ? `new RegExp(${stringify_string(source)},"${flags}")` : `new RegExp(${stringify_string(source)})`;
      case "Date":
        return `new Date(${thing.getTime()})`;
      case "URL":
        return `new URL(${stringify_string(thing.toString())})`;
      case "URLSearchParams":
        return `new URLSearchParams(${stringify_string(thing.toString())})`;
      case "Array": {
        let has_holes = false;
        let result = "[";
        for (let i = 0; i < thing.length; i += 1) {
          if (i > 0) result += ",";
          if (Object.hasOwn(thing, i)) {
            result += stringify4(thing[i]);
          } else if (!has_holes) {
            const populated_keys = valid_array_indices(thing);
            const population = populated_keys.length;
            const d = String(thing.length).length;
            const array2 = stringify_sparse_array(thing.length);
            const hole_cost = thing.length + 2;
            const sparse_cost = array2.length + 18 + population * (d + 2);
            if (hole_cost > sparse_cost) {
              const entries = populated_keys.map((k) => `${k}:${stringify4(thing[k])}`).join(",");
              return `Object.assign(${array2},{${entries}})`;
            }
            has_holes = true;
          }
        }
        const tail = thing.length === 0 || Object.hasOwn(thing, thing.length - 1) ? "" : ",";
        return result + tail + "]";
      }
      case "Set":
      case "Map":
        return `new ${type}([${Array.from(thing).map(stringify4).join(",")}])`;
      case "Int8Array":
      case "Uint8Array":
      case "Uint8ClampedArray":
      case "Int16Array":
      case "Uint16Array":
      case "Float16Array":
      case "Int32Array":
      case "Uint32Array":
      case "Float32Array":
      case "Float64Array":
      case "BigInt64Array":
      case "BigUint64Array": {
        if (is_buffer(thing)) thing = new Uint8Array(thing);
        let str2 = `new ${type}`;
        if (!names.has(thing.buffer)) {
          str2 += `([${stringify_typed_array_elements(type, thing.buffer)}])`;
        } else {
          str2 += `(${stringify4(thing.buffer)})`;
        }
        if (thing.byteLength !== thing.buffer.byteLength) {
          const start = thing.byteOffset / thing.BYTES_PER_ELEMENT;
          const end = start + thing.length;
          str2 += `.subarray(${start},${end})`;
        }
        return str2;
      }
      case "DataView": {
        let str2 = `new DataView`;
        if (!names.has(thing.buffer)) {
          str2 += `(new Uint8Array([${new Uint8Array(thing.buffer)}]).buffer`;
        } else {
          str2 += `(${stringify4(thing.buffer)}`;
        }
        if (thing.byteLength !== thing.buffer.byteLength) {
          str2 += `,${thing.byteOffset},${thing.byteLength}`;
        }
        return str2 + ")";
      }
      case "ArrayBuffer": {
        const ui8 = new Uint8Array(thing);
        return `new Uint8Array([${ui8.toString()}]).buffer`;
      }
      case "Temporal.Duration":
      case "Temporal.Instant":
      case "Temporal.PlainDate":
      case "Temporal.PlainTime":
      case "Temporal.PlainDateTime":
      case "Temporal.PlainMonthDay":
      case "Temporal.PlainYearMonth":
      case "Temporal.ZonedDateTime":
        return `${type}.from(${stringify_string(thing.toString())})`;
      default:
        const keys2 = Object.keys(thing);
        const obj = keys2.map((key) => `${safe_key(key)}:${stringify4(thing[key])}`).join(",");
        const proto = Object.getPrototypeOf(thing);
        if (proto === null) {
          return keys2.length > 0 ? `{${obj},__proto__:null}` : `{__proto__:null}`;
        }
        return `{${obj}}`;
    }
  }
  __name(stringify4, "stringify");
  const str = stringify4(value);
  if (names.size) {
    const params = [];
    const statements = [];
    const values = [];
    const reconstructions = [];
    names.forEach((name, thing) => {
      params.push(name);
      if (custom.has(thing)) {
        values.push(
          /** @type {string} */
          custom.get(thing)
        );
        return;
      }
      if (is_primitive(thing)) {
        values.push(stringify_cached_primitive(thing));
        return;
      }
      const type = get_type(thing);
      switch (type) {
        case "Number":
        case "String":
        case "Boolean":
        case "BigInt": {
          const primitive = thing.valueOf();
          if (names.has(primitive)) {
            values.push("{}");
            reconstructions.push(`${name}=Object(${stringify4(primitive)})`);
          } else {
            values.push(`Object(${stringify4(primitive)})`);
          }
          break;
        }
        case "RegExp":
          const { source, flags } = thing;
          const regexp = flags ? `new RegExp(${stringify_string(source)},"${flags}")` : `new RegExp(${stringify_string(source)})`;
          values.push(regexp);
          break;
        case "Date":
          values.push(`new Date(${thing.getTime()})`);
          break;
        case "URL":
          values.push(`new URL(${stringify_string(thing.toString())})`);
          break;
        case "URLSearchParams":
          values.push(`new URLSearchParams(${stringify_string(thing.toString())})`);
          break;
        case "Array": {
          const populated_keys = valid_array_indices(thing);
          values.push(
            thing.length > 32 + 2 * populated_keys.length ? stringify_sparse_array(thing.length) : `Array(${thing.length})`
          );
          for (const i of populated_keys) {
            statements.push(`${name}[${i}]=${stringify4(thing[i])}`);
          }
          break;
        }
        case "Set": {
          values.push(`new Set`);
          const adds = Array.from(thing).map((v) => `.add(${stringify4(v)})`);
          if (adds.length > 0) statements.push(name + adds.join(""));
          break;
        }
        case "Map": {
          values.push(`new Map`);
          const sets = Array.from(thing).map(
            ([k, v]) => `.set(${stringify4(k)}, ${stringify4(v)})`
          );
          if (sets.length > 0) statements.push(name + sets.join(""));
          break;
        }
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Float16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array": {
          if (is_buffer(thing)) thing = new Uint8Array(thing);
          let str2 = `new ${type}`;
          if (!names.has(thing.buffer)) {
            str2 += `([${stringify_typed_array_elements(type, thing.buffer)}])`;
          } else {
            str2 += `(${stringify4(thing.buffer)})`;
          }
          if (thing.byteLength !== thing.buffer.byteLength) {
            const start = thing.byteOffset / thing.BYTES_PER_ELEMENT;
            const end = start + thing.length;
            str2 += `.subarray(${start},${end})`;
          }
          values.push(`{}`);
          reconstructions.push(`${name}=${str2}`);
          break;
        }
        case "DataView": {
          let str2 = `new DataView`;
          if (!names.has(thing.buffer)) {
            str2 += `(new Uint8Array([${new Uint8Array(thing.buffer)}]).buffer`;
          } else {
            str2 += `(${stringify4(thing.buffer)}`;
          }
          if (thing.byteLength !== thing.buffer.byteLength) {
            str2 += `,${thing.byteOffset},${thing.byteLength}`;
          }
          str2 += ")";
          values.push(`{}`);
          reconstructions.push(`${name}=${str2}`);
          break;
        }
        case "ArrayBuffer":
          values.push(`new Uint8Array([${new Uint8Array(thing)}]).buffer`);
          break;
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          values.push(`${type}.from(${stringify_string(thing.toString())})`);
          break;
        default:
          values.push(Object.getPrototypeOf(thing) === null ? "Object.create(null)" : "{}");
          Object.keys(thing).forEach((key) => {
            statements.push(`${name}${safe_prop(key)}=${stringify4(thing[key])}`);
          });
      }
    });
    statements.push(`return ${str}`);
    const body = [...reconstructions, ...statements].join(";");
    if (params.length > 65534) {
      return `(function(){var[${params.join(",")}]=arguments[0];${body}}([${values.join(",")}]))`;
    }
    return `(function(${params.join(",")}){${body}}(${values.join(",")}))`;
  } else {
    return str;
  }
}
function stringify_sparse_array(length) {
  return `(function(a){a[${MAX_ARRAY_INDEX}]=0;delete a[${MAX_ARRAY_INDEX}];a.length=${length};return a}([]))`;
}
function stringify_typed_array_elements(type, buffer2) {
  const array2 = new /** @type {any} */
  globalThis[type](buffer2);
  if (type === "BigInt64Array" || type === "BigUint64Array") {
    return Array.from(array2, (element) => `${element}n`).join(",");
  }
  if (array2 instanceof Float32Array || array2 instanceof Float64Array || typeof Float16Array !== "undefined" && array2 instanceof Float16Array) {
    return Array.from(array2, (element) => Object.is(element, -0) ? "-0" : `${element}`).join(",");
  }
  return array2.toString();
}
function get_name(num) {
  let name = "";
  do {
    name = chars[num % chars.length] + name;
    num = ~~(num / chars.length) - 1;
  } while (num >= 0);
  return reserved.test(name) ? `${name}0` : name;
}
function escape_unsafe_char(c) {
  return escaped[c] || c;
}
function escape_unsafe_chars(str) {
  return str.replace(unsafe_chars, escape_unsafe_char);
}
function safe_key(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? key : escape_unsafe_chars(JSON.stringify(key));
}
function safe_prop(key) {
  return /^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(key) ? `.${key}` : `[${escape_unsafe_chars(JSON.stringify(key))}]`;
}
function stringify_primitive(thing) {
  const type = typeof thing;
  if (type === "string") return stringify_string(thing);
  if (thing === void 0) return "void 0";
  if (thing === 0 && 1 / thing < 0) return "-0";
  const str = String(thing);
  if (type === "number") return str.replace(/^(-)?0\./, "$1.");
  if (type === "bigint") return thing + "n";
  return str;
}
var chars, MIN_STRING_LENGTH, unsafe_chars, reserved;
var init_uneval = __esm({
  "node_modules/devalue/src/uneval.js"() {
    init_constants2();
    init_utils();
    chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$";
    MIN_STRING_LENGTH = 128;
    unsafe_chars = /[<\b\f\n\r\t\0\u2028\u2029]/g;
    reserved = /^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/;
    __name(uneval, "uneval");
    __name(stringify_sparse_array, "stringify_sparse_array");
    __name(stringify_typed_array_elements, "stringify_typed_array_elements");
    __name(get_name, "get_name");
    __name(escape_unsafe_char, "escape_unsafe_char");
    __name(escape_unsafe_chars, "escape_unsafe_chars");
    __name(safe_key, "safe_key");
    __name(safe_prop, "safe_prop");
    __name(stringify_primitive, "stringify_primitive");
  }
});

// node_modules/devalue/src/base64.js
function encode_native(array_buffer) {
  return new Uint8Array(array_buffer).toBase64();
}
function decode_native(base64) {
  return Uint8Array.fromBase64(base64).buffer;
}
function encode_buffer(array_buffer) {
  return Buffer.from(array_buffer).toString("base64");
}
function decode_buffer(base64) {
  return Uint8Array.from(Buffer.from(base64, "base64")).buffer;
}
function encode_legacy(array_buffer) {
  const array2 = new Uint8Array(array_buffer);
  let binary = "";
  const chunk_size = 32768;
  for (let i = 0; i < array2.length; i += chunk_size) {
    const chunk = array2.subarray(i, i + chunk_size);
    binary += String.fromCharCode.apply(null, chunk);
  }
  return btoa(binary);
}
function decode_legacy(base64) {
  const binary_string = atob(base64);
  const len = binary_string.length;
  const array2 = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    array2[i] = binary_string.charCodeAt(i);
  }
  return array2.buffer;
}
var native, buffer, encode64, decode64;
var init_base64 = __esm({
  "node_modules/devalue/src/base64.js"() {
    __name(encode_native, "encode_native");
    __name(decode_native, "decode_native");
    __name(encode_buffer, "encode_buffer");
    __name(decode_buffer, "decode_buffer");
    __name(encode_legacy, "encode_legacy");
    __name(decode_legacy, "decode_legacy");
    native = typeof Uint8Array.fromBase64 === "function";
    buffer = typeof process === "object" && process.versions?.node !== void 0;
    encode64 = native ? encode_native : buffer ? encode_buffer : encode_legacy;
    decode64 = native ? decode_native : buffer ? decode_buffer : decode_legacy;
  }
});

// node_modules/devalue/src/operations.js
function merge_operations(defaults, overrides) {
  if (!overrides) return defaults;
  const merged = (
    /** @type {T} */
    {}
  );
  for (
    const key of
    /** @type {(keyof T)[]} */
    Object.keys(defaults)
  ) {
    merged[key] = overrides[key] ?? defaults[key];
  }
  return merged;
}
var NOT_PLAIN, SYMBOL_KEYS, stringify_operations, default_stringify_operations, array_buffer_byte_length, shared_array_buffer_byte_length, parse_operations, default_parse_operations;
var init_operations = __esm({
  "node_modules/devalue/src/operations.js"() {
    init_constants2();
    init_utils();
    __name(merge_operations, "merge_operations");
    NOT_PLAIN = /* @__PURE__ */ Object.freeze({ kind: "not-plain" });
    SYMBOL_KEYS = /* @__PURE__ */ Object.freeze({ kind: "symbol-keys" });
    stringify_operations = {
      identify: /* @__PURE__ */ __name((value) => value, "identify"),
      typeOf: /* @__PURE__ */ __name((value) => value === null ? "null" : typeof value, "typeOf"),
      toPrimitive: /* @__PURE__ */ __name((value) => value, "toPrimitive"),
      tagOf: /* @__PURE__ */ __name((value) => get_type(value), "tagOf"),
      isThenable: /* @__PURE__ */ __name((value) => typeof value.then === "function", "isThenable"),
      toPromise: /* @__PURE__ */ __name((thenable) => Promise.resolve(thenable), "toPromise"),
      unbox: /* @__PURE__ */ __name((boxed) => boxed.valueOf(), "unbox"),
      toISOString: /* @__PURE__ */ __name((date) => isNaN(date.getDate()) ? "" : date.toISOString(), "toISOString"),
      toStringValue: /* @__PURE__ */ __name((value) => value.toString(), "toStringValue"),
      regExpInfo: /* @__PURE__ */ __name((regexp) => ({ source: regexp.source, flags: regexp.flags }), "regExpInfo"),
      valuesOf: /* @__PURE__ */ __name((set) => set, "valuesOf"),
      entriesOf: /* @__PURE__ */ __name((map) => map, "entriesOf"),
      viewInfo: /* @__PURE__ */ __name((view) => {
        if (is_buffer(view)) view = new Uint8Array(view);
        return {
          buffer: view.buffer,
          byteOffset: view.byteOffset,
          byteLength: view.byteLength,
          length: view.length,
          bufferByteLength: view.buffer.byteLength
        };
      }, "viewInfo"),
      toArrayBuffer: /* @__PURE__ */ __name((buffer2) => buffer2, "toArrayBuffer"),
      lengthOf: /* @__PURE__ */ __name((array2) => array2.length, "lengthOf"),
      hasOwn: /* @__PURE__ */ __name((value, key) => Object.hasOwn(value, key), "hasOwn"),
      indicesOf: /* @__PURE__ */ __name((array2) => valid_array_indices(array2), "indicesOf"),
      shapeOf: /* @__PURE__ */ __name((value) => {
        if (!is_plain_object(value)) return NOT_PLAIN;
        if (enumerable_symbols(value).length > 0) return SYMBOL_KEYS;
        return {
          kind: Object.getPrototypeOf(value) === null ? "null-proto" : "plain",
          keys: Object.keys(value)
        };
      }, "shapeOf"),
      get: /* @__PURE__ */ __name((value, key) => value[key], "get")
    };
    default_stringify_operations = /* @__PURE__ */ Object.freeze(stringify_operations);
    array_buffer_byte_length = Object.getOwnPropertyDescriptor(
      ArrayBuffer.prototype,
      "byteLength"
    ).get;
    shared_array_buffer_byte_length = typeof SharedArrayBuffer === "undefined" ? void 0 : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get;
    parse_operations = {
      fromPrimitive: /* @__PURE__ */ __name((primitive) => primitive, "fromPrimitive"),
      fromISOString: /* @__PURE__ */ __name((iso) => new Date(iso), "fromISOString"),
      fromStringValue: /* @__PURE__ */ __name((tag, text2) => {
        if (tag === "URL") return new URL(text2);
        if (tag === "URLSearchParams") return new URLSearchParams(text2);
        return Temporal[tag.slice(9)].from(text2);
      }, "fromStringValue"),
      fromArrayBuffer: /* @__PURE__ */ __name((buffer2) => buffer2, "fromArrayBuffer"),
      fromRegExpInfo: /* @__PURE__ */ __name((source, flags) => new RegExp(source, flags), "fromRegExpInfo"),
      fromViewInfo: /* @__PURE__ */ __name((tag, buffer2, byteOffset, length) => {
        try {
          array_buffer_byte_length.call(buffer2);
        } catch (error2) {
          if (!shared_array_buffer_byte_length) throw error2;
          shared_array_buffer_byte_length.call(buffer2);
        }
        const Constructor = (
          /** @type {any} */
          globalThis[tag]
        );
        return byteOffset !== void 0 ? new Constructor(buffer2, byteOffset, length) : new Constructor(buffer2);
      }, "fromViewInfo"),
      box: /* @__PURE__ */ __name((value) => Object(value), "box"),
      createArray: /* @__PURE__ */ __name((length) => new Array(length), "createArray"),
      createSparseArray: /* @__PURE__ */ __name((length) => {
        const array2 = [];
        array2[MAX_ARRAY_INDEX] = void 0;
        delete array2[MAX_ARRAY_INDEX];
        array2.length = length;
        return array2;
      }, "createSparseArray"),
      createObject: /* @__PURE__ */ __name(() => ({}), "createObject"),
      createNullPrototypeObject: /* @__PURE__ */ __name(() => /* @__PURE__ */ Object.create(null), "createNullPrototypeObject"),
      createSet: /* @__PURE__ */ __name(() => /* @__PURE__ */ new Set(), "createSet"),
      createMap: /* @__PURE__ */ __name(() => /* @__PURE__ */ new Map(), "createMap"),
      set: /* @__PURE__ */ __name((target, key, value) => {
        target[key] = value;
      }, "set"),
      addValue: /* @__PURE__ */ __name((set, value) => {
        set.add(value);
      }, "addValue"),
      addEntry: /* @__PURE__ */ __name((map, key, value) => {
        map.set(key, value);
      }, "addEntry")
    };
    default_parse_operations = /* @__PURE__ */ Object.freeze(parse_operations);
  }
});

// node_modules/devalue/src/parse.js
function parse(serialized, revivers, options2) {
  return unflatten(JSON.parse(serialized), revivers, options2);
}
function unflatten(parsed, revivers, options2) {
  const ops = merge_operations(default_parse_operations, options2?.operations);
  if (typeof parsed === "number") return hydrate(parsed, true);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("Invalid input");
  }
  const values = (
    /** @type {any[]} */
    parsed
  );
  const hydrated = Array(values.length);
  let hydrating = null;
  function hydrate(index4, standalone = false) {
    if (index4 === UNDEFINED) return ops.fromPrimitive(void 0);
    if (index4 === NAN) return ops.fromPrimitive(NaN);
    if (index4 === POSITIVE_INFINITY) return ops.fromPrimitive(Infinity);
    if (index4 === NEGATIVE_INFINITY) return ops.fromPrimitive(-Infinity);
    if (index4 === NEGATIVE_ZERO) return ops.fromPrimitive(-0);
    if (standalone || typeof index4 !== "number") {
      throw new Error(`Invalid input`);
    }
    if (index4 in hydrated) return hydrated[index4];
    if (index4 >= values.length) {
      throw new Error(`Invalid input`);
    }
    const value = values[index4];
    if (!value || typeof value !== "object") {
      hydrated[index4] = ops.fromPrimitive(value);
    } else if (Array.isArray(value)) {
      if (typeof value[0] === "string") {
        const type = value[0];
        const reviver = revivers && Object.hasOwn(revivers, type) ? revivers[type] : void 0;
        if (reviver) {
          let i = value[1];
          if (typeof i !== "number") {
            i = values.push(value[1]) - 1;
          }
          if (Object.hasOwn(hydrated, i)) {
            return hydrated[index4] = reviver(hydrated[i]);
          }
          hydrating ??= /* @__PURE__ */ new Set();
          if (hydrating.has(i)) {
            throw new Error("Invalid circular reference");
          }
          hydrating.add(i);
          hydrated[index4] = reviver(hydrate(i));
          hydrating.delete(i);
          return hydrated[index4];
        }
        switch (type) {
          case "Date":
            hydrated[index4] = ops.fromISOString(value[1]);
            break;
          case "Set":
            const set = ops.createSet();
            hydrated[index4] = set;
            for (let i = 1; i < value.length; i += 1) {
              ops.addValue(set, hydrate(value[i]));
            }
            break;
          case "Map":
            const map = ops.createMap();
            hydrated[index4] = map;
            for (let i = 1; i < value.length; i += 2) {
              ops.addEntry(map, hydrate(value[i]), hydrate(value[i + 1]));
            }
            break;
          case "RegExp":
            hydrated[index4] = ops.fromRegExpInfo(value[1], value[2]);
            break;
          case "Object": {
            const wrapped_index = value[1];
            if (typeof values[wrapped_index] === "object" && values[wrapped_index][0] !== "BigInt") {
              throw new Error("Invalid input");
            }
            hydrated[index4] = ops.box(hydrate(wrapped_index));
            break;
          }
          case "BigInt":
            hydrated[index4] = ops.fromPrimitive(BigInt(value[1]));
            break;
          case "null":
            const obj = ops.createNullPrototypeObject();
            hydrated[index4] = obj;
            for (let i = 1; i < value.length; i += 2) {
              const key = value[i];
              if (typeof key !== "string") {
                throw new Error("Cannot parse an object with a non-string key");
              }
              if (key === "__proto__") {
                throw new Error("Cannot parse an object with a `__proto__` property");
              }
              ops.set(obj, key, hydrate(value[i + 1]));
            }
            break;
          case "Int8Array":
          case "Uint8Array":
          case "Uint8ClampedArray":
          case "Int16Array":
          case "Uint16Array":
          case "Float16Array":
          case "Int32Array":
          case "Uint32Array":
          case "Float32Array":
          case "Float64Array":
          case "BigInt64Array":
          case "BigUint64Array":
          case "DataView": {
            if (values[value[1]][0] !== "ArrayBuffer") {
              throw new Error("Invalid data");
            }
            const buffer2 = hydrate(value[1]);
            hydrated[index4] = ops.fromViewInfo(type, buffer2, value[2], value[3]);
            break;
          }
          case "ArrayBuffer": {
            const base64 = value[1];
            if (typeof base64 !== "string") {
              throw new Error("Invalid ArrayBuffer encoding");
            }
            hydrated[index4] = ops.fromArrayBuffer(decode64(base64));
            break;
          }
          case "URL":
          case "URLSearchParams":
          case "Temporal.Duration":
          case "Temporal.Instant":
          case "Temporal.PlainDate":
          case "Temporal.PlainTime":
          case "Temporal.PlainDateTime":
          case "Temporal.PlainMonthDay":
          case "Temporal.PlainYearMonth":
          case "Temporal.ZonedDateTime": {
            hydrated[index4] = ops.fromStringValue(type, value[1]);
            break;
          }
          default:
            throw new Error(`Unknown type ${type}`);
        }
      } else if (value[0] === SPARSE) {
        const len = value[1];
        if (!is_valid_array_len(len)) {
          throw new Error("Invalid input");
        }
        const array2 = ops.createSparseArray(len);
        hydrated[index4] = array2;
        for (let i = 2; i < value.length; i += 2) {
          const idx = value[i];
          if (!is_valid_array_index(idx) || idx >= len) {
            throw new Error("Invalid input");
          }
          ops.set(array2, idx, hydrate(value[i + 1]));
        }
      } else {
        const array2 = ops.createArray(value.length);
        hydrated[index4] = array2;
        for (let i = 0; i < value.length; i += 1) {
          const n = value[i];
          if (n === HOLE) continue;
          ops.set(array2, i, hydrate(n));
        }
      }
    } else {
      const object = ops.createObject();
      hydrated[index4] = object;
      for (const key of Object.keys(value)) {
        if (key === "__proto__") {
          throw new Error("Cannot parse an object with a `__proto__` property");
        }
        ops.set(object, key, hydrate(value[key]));
      }
    }
    return hydrated[index4];
  }
  __name(hydrate, "hydrate");
  return hydrate(0);
}
var init_parse = __esm({
  "node_modules/devalue/src/parse.js"() {
    init_base64();
    init_constants2();
    init_operations();
    init_utils();
    __name(parse, "parse");
    __name(unflatten, "unflatten");
  }
});

// node_modules/devalue/src/stringify.js
function stringify(value, reducers, options2) {
  const stringified = run(false, value, reducers, options2);
  return typeof stringified === "string" ? stringified : `[${stringified.join(",")}]`;
}
function run(async, value, reducers, options2) {
  const ops = merge_operations(default_stringify_operations, options2?.operations);
  const stringified = [];
  const indexes = /* @__PURE__ */ new Map();
  const custom = [];
  if (reducers) {
    for (const key of Object.getOwnPropertyNames(reducers)) {
      custom.push({ key, fn: reducers[key] });
    }
  }
  const keys = [];
  let p = 0;
  function flatten(thing, index5) {
    const type = ops.typeOf(thing);
    if (type === "undefined") return UNDEFINED;
    let number;
    if (type === "number") {
      number = /** @type {number} */
      ops.toPrimitive(thing);
      if (Number.isNaN(number)) return NAN;
      if (number === Infinity) return POSITIVE_INFINITY;
      if (number === -Infinity) return NEGATIVE_INFINITY;
      if (number === 0 && 1 / number < 0) return NEGATIVE_ZERO;
    }
    const id = ops.identify(thing);
    if (indexes.has(id)) return (
      /** @type {number} */
      indexes.get(id)
    );
    index5 ??= p++;
    indexes.set(id, index5);
    for (const { key, fn } of custom) {
      const value2 = fn(thing);
      if (value2) {
        stringified[index5] = `["${key}",${flatten(value2)}]`;
        return index5;
      }
    }
    if (type === "function") {
      throw new DevalueError(`Cannot stringify a function`, keys, thing, value);
    } else if (type === "symbol") {
      throw new DevalueError(`Cannot stringify a Symbol primitive`, keys, thing, value);
    }
    let str = "";
    if (type !== "object") {
      str = stringify_primitive2(type === "number" ? number : ops.toPrimitive(thing));
    } else if (ops.isThenable(thing)) {
      if (!async) {
        throw new DevalueError(
          `Cannot stringify a Promise or thenable \u2014 use stringifyAsync instead`,
          keys,
          thing,
          value
        );
      }
      str = ops.toPromise(thing).then((value2) => {
        const i = flatten(value2, index5);
        if (i < 0) stringified[index5] = i;
      });
      str.catch(() => {
      });
    } else {
      const tag = ops.tagOf(thing);
      switch (tag) {
        case "Number":
        case "String":
        case "Boolean":
        case "BigInt":
          str = `["Object",${flatten(ops.unbox(thing))}]`;
          break;
        case "Date":
          str = `["Date","${ops.toISOString(thing)}"]`;
          break;
        case "URL":
          str = `["URL",${stringify_string(ops.toStringValue(thing))}]`;
          break;
        case "URLSearchParams":
          str = `["URLSearchParams",${stringify_string(ops.toStringValue(thing))}]`;
          break;
        case "RegExp":
          const { source, flags } = ops.regExpInfo(thing);
          str = flags ? `["RegExp",${stringify_string(source)},"${flags}"]` : `["RegExp",${stringify_string(source)}]`;
          break;
        case "Array": {
          let mostly_dense = false;
          const length = ops.lengthOf(thing);
          str = "[";
          for (let i = 0; i < length; i += 1) {
            if (i > 0) str += ",";
            if (ops.hasOwn(thing, i)) {
              keys.push(`[${i}]`);
              str += flatten(ops.get(thing, i));
              keys.pop();
            } else if (mostly_dense) {
              str += HOLE;
            } else {
              const populated_keys = ops.indicesOf(thing);
              const population = populated_keys.length;
              const d = String(length).length;
              const hole_cost = (length - population) * 3;
              const sparse_cost = 4 + d + population * (d + 1);
              if (hole_cost > sparse_cost) {
                str = "[" + SPARSE + "," + length;
                for (let j = 0; j < populated_keys.length; j++) {
                  const key = populated_keys[j];
                  keys.push(`[${key}]`);
                  str += "," + key + "," + flatten(ops.get(thing, key));
                  keys.pop();
                }
                break;
              } else {
                mostly_dense = true;
                str += HOLE;
              }
            }
          }
          str += "]";
          break;
        }
        case "Set":
          str = '["Set"';
          for (const value2 of ops.valuesOf(thing)) {
            str += `,${flatten(value2)}`;
          }
          str += "]";
          break;
        case "Map":
          str = '["Map"';
          for (const [key, value2] of ops.entriesOf(thing)) {
            const key_type = ops.typeOf(key);
            const key_is_primitive = key_type !== "object" && key_type !== "function" && key_type !== "symbol";
            keys.push(
              `.get(${key_is_primitive ? stringify_primitive2(ops.toPrimitive(key)) : "..."})`
            );
            str += `,${flatten(key)},${flatten(value2)}`;
            keys.pop();
          }
          str += "]";
          break;
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Float16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array": {
          const info = ops.viewInfo(thing);
          str = '["' + tag + '",' + flatten(info.buffer);
          if (info.byteLength !== info.bufferByteLength) {
            str += `,${info.byteOffset},${info.length}`;
          }
          str += "]";
          break;
        }
        case "DataView": {
          const info = ops.viewInfo(thing);
          str = '["' + tag + '",' + flatten(info.buffer);
          if (info.byteLength !== info.bufferByteLength) {
            str += `,${info.byteOffset},${info.byteLength}`;
          }
          str += "]";
          break;
        }
        case "ArrayBuffer": {
          const base64 = encode64(ops.toArrayBuffer(thing));
          str = `["ArrayBuffer","${base64}"]`;
          break;
        }
        case "Temporal.Duration":
        case "Temporal.Instant":
        case "Temporal.PlainDate":
        case "Temporal.PlainTime":
        case "Temporal.PlainDateTime":
        case "Temporal.PlainMonthDay":
        case "Temporal.PlainYearMonth":
        case "Temporal.ZonedDateTime":
          str = `["${tag}",${stringify_string(ops.toStringValue(thing))}]`;
          break;
        default: {
          const shape = ops.shapeOf(thing);
          if (shape.kind === "not-plain") {
            throw new DevalueError(`Cannot stringify arbitrary non-POJOs`, keys, thing, value);
          }
          if (shape.kind === "symbol-keys") {
            throw new DevalueError(`Cannot stringify POJOs with symbolic keys`, keys, thing, value);
          }
          if (shape.kind === "null-proto") {
            str = '["null"';
            for (const key of shape.keys) {
              if (key === "__proto__") {
                throw new DevalueError(
                  `Cannot stringify objects with __proto__ keys`,
                  keys,
                  thing,
                  value
                );
              }
              keys.push(stringify_key(key));
              str += `,${stringify_string(key)},${flatten(ops.get(thing, key))}`;
              keys.pop();
            }
            str += "]";
          } else {
            str = "{";
            let started = false;
            for (const key of shape.keys) {
              if (key === "__proto__") {
                throw new DevalueError(
                  `Cannot stringify objects with __proto__ keys`,
                  keys,
                  thing,
                  value
                );
              }
              if (started) str += ",";
              started = true;
              keys.push(stringify_key(key));
              str += `${stringify_string(key)}:${flatten(ops.get(thing, key))}`;
              keys.pop();
            }
            str += "}";
          }
        }
      }
    }
    stringified[index5] = str;
    return index5;
  }
  __name(flatten, "flatten");
  const index4 = flatten(value);
  if (index4 < 0) return `${index4}`;
  return stringified;
}
function stringify_primitive2(thing) {
  const type = typeof thing;
  if (type === "string") return stringify_string(thing);
  if (thing === void 0) return UNDEFINED.toString();
  if (thing === 0 && 1 / thing < 0) return NEGATIVE_ZERO.toString();
  if (type === "bigint") return `["BigInt","${thing}"]`;
  return String(thing);
}
var init_stringify = __esm({
  "node_modules/devalue/src/stringify.js"() {
    init_utils();
    init_constants2();
    init_base64();
    init_operations();
    __name(stringify, "stringify");
    __name(run, "run");
    __name(stringify_primitive2, "stringify_primitive");
  }
});

// node_modules/devalue/index.js
var init_devalue = __esm({
  "node_modules/devalue/index.js"() {
    init_uneval();
    init_parse();
    init_stringify();
  }
});

// .svelte-kit/output/server/chunks/internal.js
function set_assets(path2) {
  assets = path2;
}
function stream_from_iterable(iterable) {
  if (ReadableStream.from) return ReadableStream.from(iterable);
  const iterator = iterable[Symbol.asyncIterator]();
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next();
      if (done) controller.close();
      else controller.enqueue(value);
    },
    async cancel(reason) {
      await iterator.return?.(reason);
    }
  });
}
function stream_text(head2, chunks) {
  return stream_from_iterable((async function* () {
    yield text_encoder2.encode(head2);
    for await (const chunk of chunks) if (chunk) yield text_encoder2.encode(chunk);
  })());
}
function base64_encode(bytes) {
  if (globalThis.Buffer) return globalThis.Buffer.from(bytes).toString("base64");
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}
function base64_decode(encoded) {
  if (globalThis.Buffer) {
    const buffer2 = globalThis.Buffer.from(encoded, "base64");
    return new Uint8Array(buffer2);
  }
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
function has_data_suffix2(pathname) {
  return pathname.endsWith(DATA_SUFFIX) || pathname.endsWith(HTML_DATA_SUFFIX);
}
function add_data_suffix2(pathname) {
  if (pathname.endsWith(".html")) return pathname.replace(/\.html$/, HTML_DATA_SUFFIX);
  return pathname.replace(/\/$/, "") + DATA_SUFFIX;
}
function strip_data_suffix2(pathname) {
  if (pathname.endsWith(HTML_DATA_SUFFIX)) return pathname.slice(0, -16) + ".html";
  return pathname.slice(0, -12);
}
function has_resolution_suffix2(pathname) {
  return pathname.endsWith(ROUTE_SUFFIX) || pathname.endsWith(HTML_ROUTE_SUFFIX);
}
function add_resolution_suffix2(pathname) {
  if (pathname.endsWith(".html")) return pathname.replace(/\.html$/, HTML_ROUTE_SUFFIX);
  return pathname.replace(/\/$/, "") + ROUTE_SUFFIX;
}
function strip_resolution_suffix2(pathname) {
  if (pathname.endsWith(HTML_ROUTE_SUFFIX)) return pathname.slice(0, -15) + ".html";
  return pathname.slice(0, -11);
}
function form_field_array_conflict(_values) {
  if (verbose) throw_error("form_field_array_conflict", `Invalid array key \`${_values.key}\``, form_field_array_conflict);
  throw new Error("https://svelte.dev/e/kit/form_field_array_conflict");
}
function form_field_duplicate(_values) {
  if (verbose) throw_error("form_field_duplicate", `Form cannot contain duplicated keys \u2014 \`${_values.name}\` has ${_values.count} values`, form_field_duplicate);
  throw new Error("https://svelte.dev/e/kit/form_field_duplicate");
}
function form_field_forbidden_key(_values) {
  if (verbose) throw_error("form_field_forbidden_key", `Invalid key \`${_values.key}\`: This key is not allowed to prevent prototype pollution.`, form_field_forbidden_key);
  throw new Error("https://svelte.dev/e/kit/form_field_forbidden_key");
}
function form_field_invalid_name(_values) {
  if (verbose) throw_error("form_field_invalid_name", `Invalid field name \`${_values.name}\`: field names are written in JS object notation, so keys that would need quoting are not supported. See https://svelte.dev/docs/kit/remote-functions#form-Fields`, form_field_invalid_name);
  throw new Error("https://svelte.dev/e/kit/form_field_invalid_name");
}
function form_field_unbound(_values) {
  if (verbose) throw_error("form_field_unbound", `Form contained a field that wasn't created with \`form.fields.as(...)\`: \`${_values.name}\``, form_field_unbound);
  throw new Error("https://svelte.dev/e/kit/form_field_unbound");
}
function invalid_export(_values) {
  if (verbose) throw_error("invalid_export", _values?.file !== void 0 ? `Invalid export \`${_values.key}\` in \`${_values.file}\` (valid exports are ${_values.exports}, or anything with a \`'_'\` prefix)` : `Invalid export \`${_values.key}\` (valid exports are ${_values.exports}, or anything with a \`'_'\` prefix)`, invalid_export);
  throw new Error("https://svelte.dev/e/kit/invalid_export");
}
function invalid_export_location(_values) {
  if (verbose) throw_error("invalid_export_location", _values?.file !== void 0 ? `Invalid export \`${_values.key}\` in \`${_values.file}\` (\`${_values.key}\` is a valid export in ${_values.locations})` : `Invalid export \`${_values.key}\` (\`${_values.key}\` is a valid export in ${_values.locations})`, invalid_export_location);
  throw new Error("https://svelte.dev/e/kit/invalid_export_location");
}
function param_matcher_async(_values) {
  if (verbose) throw_error("param_matcher_async", `Async param matchers are not supported`, param_matcher_async);
  throw new Error("https://svelte.dev/e/kit/param_matcher_async");
}
function param_matcher_result_invalid(_values) {
  if (verbose) throw_error("param_matcher_result_invalid", `Param matcher must return a string, number, boolean, or bigint`, param_matcher_result_invalid);
  throw new Error("https://svelte.dev/e/kit/param_matcher_result_invalid");
}
function url_hash_unavailable2(_values) {
  if (verbose) throw_error("url_hash_unavailable", `Cannot access \`event.url.hash\`. Consider using \`page.url.hash\` inside a component instead`, url_hash_unavailable2);
  throw new Error("https://svelte.dev/e/kit/url_hash_unavailable");
}
function run_matcher(matcher, value) {
  const result = matcher["~standard"].validate(value);
  if (result instanceof Promise) param_matcher_async();
  if (result.issues) return { success: false };
  const parsed = result.value;
  if (typeof parsed !== "string" && typeof parsed !== "number" && typeof parsed !== "boolean" && typeof parsed !== "bigint") param_matcher_result_invalid();
  return {
    success: true,
    value: parsed
  };
}
function exec(match, params, matchers) {
  const result = {};
  const values = match.slice(1);
  const values_needing_match = values.filter((value) => value !== void 0);
  let buffered = 0;
  for (let i = 0; i < params.length; i += 1) {
    const param = params[i];
    let value = values[i - buffered];
    if (param.chained && param.rest && buffered) {
      value = values.slice(i - buffered, i + 1).filter((s2) => s2).join("/");
      buffered = 0;
    }
    if (value === void 0) {
      if (param.rest) value = "";
      else continue;
    }
    const decoded = decodeURIComponent(value);
    if (param.matcher) {
      const outcome = run_matcher(matchers[param.matcher], decoded);
      if (!outcome.success) {
        if (param.optional && param.chained) {
          buffered++;
          continue;
        }
        return;
      }
      result[param.name] = outcome.value;
    } else result[param.name] = decoded;
    const next_param = params[i + 1];
    const next_value = values[i + 1];
    if (next_param && !next_param.rest && next_param.optional && next_value && param.chained) buffered = 0;
    if (!next_param && !next_value && Object.keys(result).length === values_needing_match.length) buffered = 0;
  }
  if (buffered) return;
  return result;
}
function find_route(path2, routes, matchers) {
  for (const route of routes) {
    const match = route.pattern.exec(path2);
    if (!match) continue;
    const matched = exec(match, route.params, matchers);
    if (matched) return {
      route,
      params: matched
    };
  }
  return null;
}
function resolve(base, path2) {
  if (path2[0] === "/" && path2[1] === "/") return path2;
  let url2 = new URL(base, internal2);
  url2 = new URL(path2, url2);
  return url2.protocol === internal2.protocol ? url2.pathname + url2.search + url2.hash : url2.href;
}
function relative_pathname(from, to) {
  const segment = to.replace(/\/$/, "").split("/").at(-1);
  return from.endsWith("/") ? `../${segment}` : `${segment}/`;
}
function normalize_path(path2, trailing_slash) {
  if (path2 === "/" || trailing_slash === "ignore") return path2;
  if (trailing_slash === "never") return path2.endsWith("/") ? path2.slice(0, -1) : path2;
  else if (trailing_slash === "always" && !path2.endsWith("/")) return path2 + "/";
  return path2;
}
function decode_pathname(pathname) {
  return pathname.split("%25").map(decodeURI).join("%25");
}
function make_trackable(url2, callback, search_params_callback, allow_hash = false) {
  const tracked = new URL(url2);
  Object.defineProperty(tracked, "searchParams", {
    value: new Proxy(tracked.searchParams, { get(obj, key) {
      if (key === "get" || key === "getAll" || key === "has") return (param, ...rest) => {
        search_params_callback(param);
        return obj[key](param, ...rest);
      };
      callback();
      const value = Reflect.get(obj, key);
      return typeof value === "function" ? value.bind(obj) : value;
    } }),
    enumerable: true,
    configurable: true
  });
  const tracked_url_properties = [
    "href",
    "pathname",
    "search",
    "toString",
    "toJSON"
  ];
  if (allow_hash) tracked_url_properties.push("hash");
  for (const property of tracked_url_properties) Object.defineProperty(tracked, property, {
    get() {
      callback();
      return url2[property];
    },
    enumerable: true,
    configurable: true
  });
  tracked[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = (_depth, opts, inspect) => {
    return inspect(url2, opts);
  };
  tracked.searchParams[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = (_depth, opts, inspect) => {
    return inspect(url2.searchParams, opts);
  };
  if (!allow_hash) disable_hash(tracked);
  return tracked;
}
function disable_hash(url2) {
  allow_nodejs_console_log(url2);
  Object.defineProperty(url2, "hash", { get() {
    return url_hash_unavailable2();
  } });
}
function disable_search(url2) {
  allow_nodejs_console_log(url2);
  for (const property of ["search", "searchParams"]) Object.defineProperty(url2, property, { get() {
    return url_search_unavailable_prerender({ property });
  } });
}
function allow_nodejs_console_log(url2) {
  url2[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = (_depth, opts, inspect) => {
    return inspect(new URL(url2), opts);
  };
}
function noop() {
}
function once(fn) {
  let done = false;
  let result;
  return () => {
    if (done) return result;
    done = true;
    return result = fn();
  };
}
function disallow_on_server(name, parens = "(...)") {
  return () => {
    server_api_unavailable({ name: `${name}${parens}` });
  };
}
function set_nested_value(object, field, value) {
  deep_set(object, split_path(field.name), value);
}
function parse_form_key(form_id, key) {
  const suffix = "/" + form_id;
  let name = key;
  let image_coordinate = "";
  if (name.startsWith("i:") && (name.endsWith(suffix + ".x") || name.endsWith(suffix + ".y"))) {
    image_coordinate = name[name.length - 1];
    name = name.slice(0, -2);
  }
  if (!name.endsWith(suffix)) form_field_unbound({ name });
  name = name.slice(0, -suffix.length);
  let type = null;
  if (name.startsWith("n:")) {
    name = name.slice(2);
    type = "number";
  } else if (name.startsWith("b:")) {
    name = name.slice(2);
    type = "boolean";
  } else if (name.startsWith("i:")) {
    name = name.slice(2);
    type = "number";
  }
  const is_array2 = name.endsWith("[]");
  if (is_array2) name = name.slice(0, -2);
  if (image_coordinate) name += "." + image_coordinate;
  return {
    name,
    type,
    is_array: is_array2
  };
}
function coerce_form_value(type, value) {
  if (Array.isArray(value)) return value.map((value2) => coerce_form_value(type, value2));
  if (type === "number") return value === "" ? void 0 : parseFloat(value);
  if (type === "boolean") return value === "on";
  return value;
}
function convert_formdata(form_id, data) {
  const result = {};
  for (const field_name of data.keys()) {
    const values = data.getAll(field_name);
    const field = parse_form_key(form_id, field_name);
    const entries = values.filter((entry) => typeof entry === "string" || entry.name !== "" || entry.size > 0);
    if (entries.length === 0 && !field.is_array) continue;
    if (entries.length > 1 && !field.is_array) form_field_duplicate({
      name: field.name,
      count: String(entries.length)
    });
    set_nested_value(result, field, coerce_form_value(field.type, field.is_array ? entries : entries[0]));
  }
  return result;
}
async function deserialize_binary_form(request, form_id) {
  if (request.headers.get("content-type") !== "application/x-sveltekit-formdata") {
    const form_data = await request.formData();
    return {
      data: convert_formdata(form_id, form_data),
      meta: {},
      form_data
    };
  }
  if (!request.body) throw deserialize_error("no body");
  const reader = request.body.getReader();
  const chunks = [];
  function get_chunk(index4) {
    if (index4 in chunks) return chunks[index4];
    let i = chunks.length;
    while (i <= index4) {
      const previous = chunks[i - 1] ?? Promise.resolve(void 0);
      chunks[i] = previous.then(() => reader.read()).then((chunk) => chunk.value);
      i++;
    }
    return chunks[index4];
  }
  __name(get_chunk, "get_chunk");
  async function get_buffer(offset, length) {
    const parts = [];
    let total = 0;
    for await (const part of read_range(get_chunk, offset, length)) {
      parts.push(part);
      total += part.byteLength;
    }
    if (total < length || parts.length === 0) return null;
    if (parts.length === 1) return parts[0];
    const buffer2 = new Uint8Array(length);
    let cursor = 0;
    for (const part of parts) {
      buffer2.set(part, cursor);
      cursor += part.byteLength;
    }
    return buffer2;
  }
  __name(get_buffer, "get_buffer");
  const header = await get_buffer(0, HEADER_BYTES);
  if (!header) throw deserialize_error("too short");
  if (header[0] !== BINARY_FORM_VERSION) throw deserialize_error(`got version ${header[0]}, expected version ${BINARY_FORM_VERSION}`);
  const header_view = new DataView(header.buffer, header.byteOffset, header.byteLength);
  const data_length = header_view.getUint32(1, true);
  const file_offsets_length = header_view.getUint16(5, true);
  const data_buffer = await get_buffer(HEADER_BYTES, data_length);
  if (!data_buffer) throw deserialize_error("data too short");
  let file_offsets;
  let files_start_offset;
  if (file_offsets_length > 0) {
    const file_offsets_buffer = await get_buffer(HEADER_BYTES + data_length, file_offsets_length);
    if (!file_offsets_buffer) throw deserialize_error("file offset table too short");
    const parsed_offsets = JSON.parse(text_decoder.decode(file_offsets_buffer));
    if (!Array.isArray(parsed_offsets) || parsed_offsets.some((n) => typeof n !== "number" || !Number.isInteger(n) || n < 0)) throw deserialize_error("invalid file offset table");
    file_offsets = parsed_offsets;
    files_start_offset = HEADER_BYTES + data_length + file_offsets_length;
  }
  const file_spans = [];
  const [data, meta] = parse(text_decoder.decode(data_buffer), { File: /* @__PURE__ */ __name(([name, type, size, last_modified, index4]) => {
    if (typeof name !== "string" || typeof type !== "string" || !Number.isSafeInteger(size) || size < 0 || !Number.isSafeInteger(last_modified) || !Number.isSafeInteger(index4) || index4 < 0) throw deserialize_error("invalid file metadata");
    let offset = file_offsets[index4];
    if (offset === void 0) throw deserialize_error("duplicate file offset table index");
    file_offsets[index4] = void 0;
    offset += files_start_offset;
    file_spans.push({
      offset,
      size
    });
    return new Proxy(new LazyFile(name, type, size, last_modified, get_chunk, offset), { getPrototypeOf() {
      return File.prototype;
    } });
  }, "File") });
  file_spans.sort((a, b) => a.offset - b.offset || a.size - b.size);
  for (let i = 1; i < file_spans.length; i++) {
    const previous = file_spans[i - 1];
    const current = file_spans[i];
    const previous_end = previous.offset + previous.size;
    if (previous_end < current.offset) throw deserialize_error("gaps in file data");
    if (previous_end > current.offset) throw deserialize_error("overlapping file data");
  }
  (async () => {
    let has_more = true;
    while (has_more) has_more = !!await get_chunk(chunks.length);
  })().catch(noop);
  return {
    data,
    meta,
    form_data: null
  };
}
function deserialize_error(message) {
  return new SvelteKitError(400, "Bad Request", `Could not deserialize binary form: ${message}`);
}
async function* read_range(get_chunk, offset, length) {
  let chunk_start = 0;
  for (let index4 = 0; ; index4++) {
    const chunk = await get_chunk(index4);
    if (!chunk) return;
    const chunk_end = chunk_start + chunk.byteLength;
    if (chunk_end > offset) {
      yield chunk.subarray(Math.max(0, offset - chunk_start), Math.min(chunk.byteLength, offset + length - chunk_start));
      if (offset + length <= chunk_end) return;
    }
    chunk_start = chunk_end;
  }
}
function split_path(path2) {
  if (!path_regex.test(path2)) form_field_invalid_name({ name: path2 });
  return path2.split(/\.|\[|\]/).filter(Boolean);
}
function check_prototype_pollution(key) {
  if (key === "__proto__" || key === "constructor" || key === "prototype") form_field_forbidden_key({ key });
}
function deep_set(object, keys, value) {
  let current = object;
  for (let i = 0; i < keys.length - 1; i += 1) {
    const key = keys[i];
    check_prototype_pollution(key);
    const is_array2 = /^\d+$/.test(keys[i + 1]);
    const inner = Object.hasOwn(current, key) ? current[key] : void 0;
    const exists = inner != null;
    if (exists && is_array2 !== Array.isArray(inner)) form_field_array_conflict({ key: keys[i + 1] });
    if (!exists) {
      if (value === DELETE_KEY) return;
      current[key] = is_array2 ? [] : {};
    }
    current = current[key];
  }
  const final_key = keys[keys.length - 1];
  check_prototype_pollution(final_key);
  if (value === DELETE_KEY) delete current[final_key];
  else current[final_key] = value;
}
function negotiate(accept, types) {
  const parts = [];
  accept.split(",").forEach((str, i) => {
    const match = /^[ \t]*([^/ \t]+)\/([^; \t]+)[ \t]*(?:;[ \t]*q=([0-9.]+))?/.exec(str);
    if (match) {
      const [, type, subtype, q = "1"] = match;
      parts.push({
        type,
        subtype,
        q: +q,
        i
      });
    }
  });
  parts.sort((a, b) => {
    if (a.q !== b.q) return b.q - a.q;
    if (a.subtype === "*" !== (b.subtype === "*")) return a.subtype === "*" ? 1 : -1;
    if (a.type === "*" !== (b.type === "*")) return a.type === "*" ? 1 : -1;
    return a.i - b.i;
  });
  let accepted;
  let min_priority = Infinity;
  for (const mimetype of types) {
    const [type, subtype] = mimetype.split("/");
    const priority = parts.findIndex((part) => (part.type === type || part.type === "*") && (part.subtype === subtype || part.subtype === "*"));
    if (priority !== -1 && priority < min_priority) {
      accepted = mimetype;
      min_priority = priority;
    }
  }
  return accepted;
}
function matches_content_type(header, ...types) {
  const type = header?.split(";", 1)[0].trim() ?? "";
  return types.includes(type.toLowerCase());
}
function is_form_content_type(request) {
  return matches_content_type(request.headers.get("content-type"), "application/x-www-form-urlencoded", "multipart/form-data", "text/plain", BINARY_FORM_CONTENT_TYPE);
}
function init_transport(transport) {
  const transporters = Object.entries(transport);
  has_custom_transporters = transporters.length > 0;
  const replacer = /* @__PURE__ */ __name((thing) => {
    for (const key of Object.keys(transport)) {
      const encoded = transport[key].encode(thing);
      if (encoded) return `app.decode('${key}', ${uneval(encoded, replacer)})`;
    }
  }, "replacer");
  encoders = Object.fromEntries(transporters.map(([k, v]) => [k, v.encode]));
  decoders = Object.fromEntries(transporters.map(([k, v]) => [k, v.decode]));
  uneval2 = /* @__PURE__ */ __name((data) => uneval(data, replacer), "uneval");
  stringify2 = /* @__PURE__ */ __name((data) => stringify(data, encoders), "stringify");
  parse2 = /* @__PURE__ */ __name((data) => parse(data, decoders), "parse");
}
function fetch_cache_url(url2, page2) {
  return url2.origin === page2.origin ? url2.href.slice(page2.origin.length) : url2.href;
}
function create_remote_arg_revivers() {
  const remote_fns_revivers = {
    /** @type {(value: unknown) => unknown} */
    [remote_object]: (value) => value,
    /** @type {(value: unknown) => Map<unknown, unknown>} */
    [remote_map]: (value) => {
      if (!Array.isArray(value)) throw new Error("Invalid data for Map reviver");
      const map = /* @__PURE__ */ new Map();
      for (const item of value) {
        if (!Array.isArray(item) || item.length !== 2 || typeof item[0] !== "string" || typeof item[1] !== "string") throw new Error("Invalid data for Map reviver");
        const [key, val] = item;
        map.set(parse3(key), parse3(val));
      }
      return map;
    },
    /** @type {(value: unknown) => Set<unknown>} */
    [remote_set]: (value) => {
      if (!Array.isArray(value)) throw new Error("Invalid data for Set reviver");
      const set = /* @__PURE__ */ new Set();
      for (const item of value) {
        if (typeof item !== "string") throw new Error("Invalid data for Set reviver");
        set.add(parse3(item));
      }
      return set;
    },
    /** @type {(value: any) => File} */
    [remote_file]: (value) => {
      if (!value || typeof value !== "object" || typeof value.name !== "string" || typeof value.type !== "string" || typeof value.size !== "number" || typeof value.lastModified !== "number" || !(value.data instanceof ArrayBuffer)) throw new Error("Invalid data for File reviver");
      const { data, name, ...meta } = value;
      return new File([data], name, meta);
    }
  };
  const all_revivers = {
    ...decoders,
    ...remote_fns_revivers
  };
  const parse3 = /* @__PURE__ */ __name((data) => parse(data, all_revivers), "parse");
  return all_revivers;
}
function parse_remote_arg(string) {
  if (!string) return void 0;
  const json_string = text_decoder.decode(base64_decode(string.replaceAll("-", "+").replaceAll("_", "/")));
  return parse(json_string, create_remote_arg_revivers());
}
function create_remote_key(id, payload2) {
  return id + "/" + payload2;
}
function split_remote_key(key) {
  const i = key.lastIndexOf("/");
  if (i === -1) throw new Error(`Invalid remote key: ${key}`);
  return {
    id: key.slice(0, i),
    payload: key.slice(i + 1)
  };
}
function set_error_stack(error2, stack) {
  try {
    Reflect.set(error2, "stack", stack);
  } catch {
  }
  return error2.stack;
}
function coalesce_to_error(err) {
  return err instanceof Error || err && err.name && err.message ? err : new Error(JSON.stringify(err));
}
function normalize_error(error2) {
  return error2;
}
function get_status(error2) {
  return error2 instanceof HttpError || error2 instanceof SvelteKitError ? error2.status : 500;
}
function handle_error_async_without_async_svelte(_values) {
  console.warn("https://svelte.dev/e/kit/handle_error_async_without_async_svelte");
}
function handle_error_and_jsonify(event, state, error2) {
  if (error2 instanceof HandledHttpError) return error2.body;
  let caught;
  if (error2 instanceof HttpError) caught = {
    kind: "app",
    error: error2.body
  };
  else if (error2 instanceof SvelteKitError) caught = {
    kind: "framework",
    error: {
      status: error2.status,
      message: error2.text
    }
  };
  else if (error2 instanceof ValidationError) caught = {
    kind: "validation",
    error: {
      status: 400,
      message: "Bad Request"
    },
    issues: error2.issues
  };
  else {
    caught = {
      kind: "unknown",
      error: error2
    };
    let e = error2;
    while (e instanceof Error) {
      fix_stack_trace(e);
      e = e.cause;
    }
  }
  const fallback = caught.kind === "unknown" ? {
    status: 500,
    message: "Internal Error"
  } : caught.error;
  function merge(body) {
    return {
      ...fallback,
      ...body
    };
  }
  __name(merge, "merge");
  let result;
  try {
    const input = {
      ...caught,
      event
    };
    result = with_request_store({
      event,
      state
    }, () => hooks.handleError(input));
  } catch (hook_error) {
    log_handle_error_hook_failure(error2, hook_error);
    return {
      status: fallback.status,
      message: "Internal Error"
    };
  }
  if (result instanceof Promise) {
    if (state.is_in_render) {
      handle_error_async_without_async_svelte();
      result.catch((hook_error) => log_handle_error_hook_failure(error2, hook_error));
      return {
        status: fallback.status,
        message: "Internal Error"
      };
    }
    return result.then(merge, (hook_error) => {
      log_handle_error_hook_failure(error2, hook_error);
      return {
        status: fallback.status,
        message: "Internal Error"
      };
    });
  }
  return merge(result);
}
function log_handle_error_hook_failure(error2, hook_error) {
  const failure = capture_error(() => handle_error_hook_failed(void 0, { cause: coalesce_to_error(hook_error) }));
  failure.stack = `${failure.name}: ${failure.message}`;
  console.error(failure);
  if (error2 instanceof SvelteKitError) console.error(`Original error: ${error2.status} ${error2.text}: ${error2.message}`);
  else console.error("Original error:", error2);
}
function method_not_allowed(mod, method) {
  return text(`${method} method not allowed`, {
    status: 405,
    headers: { allow: allowed_methods(mod).join(", ") }
  });
}
function allowed_methods(mod) {
  const allowed = ENDPOINT_METHODS.filter((method) => method in mod);
  if ("GET" in mod && !("HEAD" in mod)) allowed.push("HEAD");
  return allowed;
}
function redirect_response(status, location) {
  return new Response(void 0, {
    status,
    headers: { location }
  });
}
function with_version_header(response) {
  response.headers.set("x-sveltekit-version", "1796233655943");
  return response;
}
function throw_devalue_error(event, error2) {
  const id = event.route.id;
  if (error2.path) load_not_serializable({
    id,
    message: error2.message,
    path: error2.path
  }, { cause: error2 });
  if (error2.path === "") load_not_plain_object({ id }, { cause: error2 });
  throw new Error(error2.message, { cause: error2 });
}
function serialize_uses(node) {
  const uses = {};
  if (node.uses && node.uses.dependencies.size > 0) uses.dependencies = Array.from(node.uses.dependencies);
  if (node.uses && node.uses.search_params.size > 0) uses.search_params = Array.from(node.uses.search_params);
  if (node.uses && node.uses.params.size > 0) uses.params = Array.from(node.uses.params);
  if (node.uses?.parent) uses.parent = 1;
  if (node.uses?.route) uses.route = 1;
  if (node.uses?.url) uses.url = 1;
  return uses;
}
function has_prerendered_path(pathname) {
  return manifest.prerendered_routes.has(pathname) || pathname.at(-1) === "/" && manifest.prerendered_routes.has(pathname.slice(0, -1));
}
function get_node_type(node_id) {
  const filename = node_id?.split("/")?.at(-1);
  if (!filename) return "unknown";
  return filename.split(".").slice(0, -1).join(".");
}
function is_action_json_request(event) {
  return negotiate(event.request.headers.get("accept") ?? "*/*", ["application/json", "text/html"]) === "application/json" && event.request.method === "POST";
}
async function handle_action_json_request(event, state, server2) {
  return action_result_json(event, state, await handle_action_request(event, state, server2));
}
async function action_result_json(event, state, result) {
  if (result.type === "redirect") return action_json(result);
  if (result.type === "error") {
    const error2 = await handle_error_and_jsonify(event, state, result.error);
    return action_json({
      ...result,
      error: error2
    }, { status: error2.status });
  }
  if (result.type === "success" && !result.data) return action_json({
    ...result,
    status: 204,
    data: void 0
  });
  try {
    return action_json({
      ...result,
      data: try_serialize(result.data, stringify2, event.route.id)
    }, { status: result.status });
  } catch (error2) {
    return action_result_json(event, state, action_error_result(error2, result.location));
  }
}
function get_action_location(url2) {
  const location = new URL(url2);
  for (const key of location.searchParams.keys()) if (key.startsWith("/")) {
    location.searchParams.delete(key);
    break;
  }
  return (location.pathname.startsWith("//") ? "/." + location.pathname : location.pathname) + location.search;
}
function method_not_allowed_result(event, location) {
  event.setHeaders({ allow: "GET" });
  return {
    type: "error",
    location,
    error: new SvelteKitError(405, "Method Not Allowed", `POST method not allowed. No form actions exist for this page`)
  };
}
function action_error_result(error2, location) {
  const err = normalize_error(error2);
  if (err instanceof Redirect) return {
    type: "redirect",
    status: err.status,
    location: err.location
  };
  return {
    type: "error",
    location,
    error: err
  };
}
function action_json_redirect(redirect) {
  return action_json({
    type: "redirect",
    status: redirect.status,
    location: redirect.location
  });
}
function action_json(data, init2) {
  return with_version_header(Response.json(data, init2));
}
function is_action_request(event) {
  return event.request.method === "POST";
}
async function handle_action_request(event, state, server2) {
  const actions = server2?.actions;
  const location = get_action_location(event.url);
  if (!actions) return method_not_allowed_result(event, location);
  check_named_default_separate(actions);
  try {
    const data = await call_action(event, state, actions);
    if (data instanceof ActionFailure) return {
      type: "failure",
      status: data.status,
      location,
      data: data.data
    };
    else return {
      type: "success",
      status: 200,
      location,
      data
    };
  } catch (error2) {
    return action_error_result(error2 instanceof ActionFailure ? capture_error(() => action_throw_fail()) : error2, location);
  }
}
function check_named_default_separate(actions) {
  if (actions.default && Object.keys(actions).length > 1) action_default_with_named();
}
async function call_action(event, state, actions) {
  const url2 = new URL(event.request.url);
  let name = "default";
  for (const param of url2.searchParams) if (param[0].startsWith("/")) {
    name = param[0].slice(1);
    if (name === "default") action_name_reserved();
    break;
  }
  if (!Object.hasOwn(actions, name)) throw new SvelteKitError(404, "Not Found", `No action with name '${name}' found`);
  const action = actions[name];
  if (!is_form_content_type(event.request)) throw new SvelteKitError(415, "Unsupported Media Type", `Form actions expect form-encoded data \u2014 received ${event.request.headers.get("content-type")}`);
  return record_span({
    name: "sveltekit.form_action",
    attributes: {
      "sveltekit.form_action.name": name,
      "http.route": event.route.id || "unknown"
    },
    fn: /* @__PURE__ */ __name(async (current) => {
      const traced_event = merge_tracing(event, current);
      const result = await with_request_store({
        event: traced_event,
        state
      }, () => action(traced_event));
      if (result instanceof ActionFailure) current.setAttributes({
        "sveltekit.form_action.result.type": "failure",
        "sveltekit.form_action.result.status": result.status
      });
      return result;
    }, "fn")
  });
}
function uneval_action_response(data, route_id) {
  return try_serialize(data, uneval2, route_id);
}
function try_serialize(data, fn, route_id) {
  try {
    return fn(data);
  } catch (error2) {
    if (data instanceof Response) action_response_not_serializable({ id: route_id }, { cause: error2 });
    if ("path" in error2) {
      const values = {
        id: route_id,
        message: error2.message
      };
      action_data_not_serializable(error2.path === "" ? values : {
        ...values,
        path: `data${error2.path}`
      }, { cause: error2 });
    }
    throw error2;
  }
}
function create_live_query_response(event, state, internals, arg) {
  const cancellation = new AbortController();
  const live_event = {
    ...event,
    request: new Request(event.request, { signal: AbortSignal.any([event.request.signal, cancellation.signal]) })
  };
  const generator = internals.run(live_event, state, arg);
  let open = true;
  let pulling = false;
  let stream_controller;
  let keep_alive;
  let result;
  function schedule_keep_alive() {
    clearTimeout(keep_alive);
    keep_alive = setTimeout(() => {
      if (!open) return;
      if ((stream_controller.desiredSize ?? 0) > 0) stream_controller.enqueue(text_encoder2.encode(": keep-alive\n\n"));
      schedule_keep_alive();
    }, KEEP_ALIVE_INTERVAL);
  }
  __name(schedule_keep_alive, "schedule_keep_alive");
  function send(data) {
    if (!open) return;
    stream_controller.enqueue(text_encoder2.encode("data: " + JSON.stringify(data) + "\n\n"));
    schedule_keep_alive();
  }
  __name(send, "send");
  function teardown(cancelled) {
    if (!open) return;
    open = false;
    clearTimeout(keep_alive);
    cancellation.abort();
    if (!cancelled) stream_controller.close();
    generator.return(void 0).catch(() => {
    });
  }
  __name(teardown, "teardown");
  event.request.signal.addEventListener("abort", () => teardown(true), { once: true });
  return new Response(new ReadableStream({
    start(controller) {
      stream_controller = controller;
      schedule_keep_alive();
    },
    async pull() {
      if (!open || pulling) return;
      pulling = true;
      try {
        while (open) {
          const { value, done } = await generator.next();
          if (!open) return;
          if (done) {
            teardown(false);
            return;
          }
          if (result !== (result = stringify2(value))) {
            send({
              type: "result",
              result
            });
            return;
          }
        }
      } catch (error2) {
        if (!open) return;
        if (error2 instanceof Redirect) send({
          type: "redirect",
          location: error2.location
        });
        else send({
          type: "error",
          error: await handle_error_and_jsonify(event, state, error2)
        });
        teardown(false);
      } finally {
        pulling = false;
      }
    },
    cancel() {
      teardown(true);
    }
  }), { headers: {
    "cache-control": "private, no-store",
    "content-type": "text/event-stream"
  } });
}
async function handle_remote_call(event, state, id) {
  return record_span({
    name: "sveltekit.remote.call",
    attributes: { "sveltekit.remote.call.id": id },
    fn: /* @__PURE__ */ __name(async (current) => {
      const traced_event = merge_tracing(event, current);
      return with_version_header(await with_request_store({
        event: traced_event,
        state
      }, () => handle_remote_call_internal(traced_event, state, id)));
    }, "fn")
  });
}
async function handle_remote_call_internal(event, state, id) {
  const [hash2, name, additional_args] = id.split("/");
  const remotes = manifest.remotes;
  if (!Object.hasOwn(remotes, hash2)) error(404);
  const module2 = await remotes[hash2]();
  const fn = Object.hasOwn(module2.default, name) ? module2.default[name] : void 0;
  if (!fn) error(404);
  const internals = fn.__;
  event.tracing.current.setAttributes({
    "sveltekit.remote.call.type": internals.type,
    "sveltekit.remote.call.name": internals.name
  });
  const headers2 = state.prerendering ? void 0 : { "cache-control": "private, no-store" };
  try {
    const data = {};
    switch (internals.type) {
      case "query_live":
        if (event.request.method !== "GET") throw new SvelteKitError(405, "Method Not Allowed", `\`query.live\` functions must be invoked via GET request, not ${event.request.method}`);
        return create_live_query_response(event, state, internals, parse_remote_arg(new URL(event.request.url).searchParams.get("payload")));
      case "query_batch": {
        if (event.request.method !== "POST") throw new SvelteKitError(405, "Method Not Allowed", `\`query.batch\` functions must be invoked via POST request, not ${event.request.method}`);
        const { payloads } = await event.request.json();
        const args = await Promise.all(payloads.map((payload2) => parse_remote_arg(payload2)));
        data._ = await with_request_store({
          event,
          state
        }, () => internals.run(args));
        break;
      }
      case "form": {
        if (event.request.method !== "POST") throw new SvelteKitError(405, "Method Not Allowed", `\`form\` functions must be invoked via POST request, not ${event.request.method}`);
        if (!is_form_content_type(event.request)) throw new SvelteKitError(415, "Unsupported Media Type", `\`form\` functions expect form-encoded data \u2014 received ${event.request.headers.get("content-type")}`);
        const { data: input, meta, form_data } = await deserialize_binary_form(event.request, internals.id);
        state.remote.requested = create_requested_map(meta.remote_refreshes);
        if (additional_args && !("id" in input)) input.id = JSON.parse(decodeURIComponent(additional_args));
        const fn2 = internals.fn;
        data._ = await with_request_store({
          event,
          state: {
            ...state,
            is_in_remote_form_or_command: true
          }
        }, () => fn2(input, meta, form_data));
        if (data._.issues) return Response.json({
          type: "result",
          data: stringify2(data)
        }, { headers: headers2 });
        break;
      }
      case "command": {
        const { payload: payload2, refreshes } = await event.request.json();
        state.remote.requested = create_requested_map(refreshes);
        const arg = parse_remote_arg(payload2);
        data._ = await with_request_store({
          event,
          state: {
            ...state,
            is_in_remote_form_or_command: true
          }
        }, () => fn(arg));
        break;
      }
      case "prerender":
        data._ = await with_request_store({
          event,
          state
        }, () => fn(parse_remote_arg(additional_args)));
        break;
      case "query": {
        const payload2 = new URL(event.request.url).searchParams.get("payload");
        data._ = await with_request_store({
          event,
          state
        }, () => fn(parse_remote_arg(payload2)));
        break;
      }
    }
    await collect_remote_data(data, event, state);
    if (state.remote.ignored?.size) data.i = Array.from(state.remote.ignored);
    return Response.json({
      type: "result",
      data: stringify2(data)
    }, { headers: headers2 });
  } catch (error2) {
    if (error2 instanceof Redirect) {
      const data = await collect_remote_data({ redirect: error2.location }, event, state);
      return Response.json({
        type: "result",
        data: stringify2(data)
      }, { headers: headers2 });
    }
    const transformed = await handle_error_and_jsonify(event, state, error2);
    return Response.json({
      type: "error",
      error: transformed
    }, {
      status: state.prerendering ? transformed.status : void 0,
      headers: { "cache-control": "private, no-store" }
    });
  }
}
async function collect_remote_data(data, event, state) {
  function convert_error(error2) {
    return Promise.resolve(handle_error_and_jsonify(event, state, error2));
  }
  __name(convert_error, "convert_error");
  const promises = [];
  const processed = /* @__PURE__ */ new Set();
  if (state.remote.explicit) {
    const { explicit } = state.remote;
    const inflight = [];
    const drain = /* @__PURE__ */ __name(() => {
      for (const [remote_key, { internals, fn }] of explicit) {
        explicit.delete(remote_key);
        if (processed.has(remote_key)) continue;
        processed.add(remote_key);
        data.r = true;
        const type = internals.type === "query_live" ? "l" : internals.type[0];
        inflight.push(fn().then((v) => {
          (data[type] ??= {})[remote_key] = { v };
          drain();
        }, async (e) => {
          if (!(e instanceof Redirect)) (data[type] ??= {})[remote_key] = { e: await convert_error(e) };
          drain();
        }));
      }
    }, "drain");
    drain();
    for (const promise of inflight) await promise;
  }
  if (state.remote.implicit) for (const [internals, record] of state.remote.implicit) {
    if (!internals.id) continue;
    for (const key in record) {
      const remote_key = internals.type === "form" ? key : create_remote_key(internals.id, key);
      if (processed.has(remote_key)) continue;
      const type = internals.type === "query_live" ? "l" : internals.type[0];
      const promise = state.remote.data?.get(internals)?.[key] ?? record[key]();
      let resolved = true;
      await Promise.race([Promise.resolve(promise).then((v) => {
        if (resolved) ((data[type] ??= {})[remote_key] ??= {}).v = v;
      }, (e) => {
        if (e instanceof Redirect) return;
        if (resolved) promises.push(convert_error(e).then((e2) => {
          ((data[type] ??= {})[remote_key] ??= {}).e = e2;
        }));
      }), Promise.resolve().then(() => resolved = false)]);
    }
  }
  await Promise.all(promises);
  return data;
}
function create_requested_map(refreshes) {
  const requested = /* @__PURE__ */ new Map();
  for (const key of refreshes ?? []) {
    const parts = split_remote_key(key);
    const existing = requested.get(parts.id);
    if (existing) existing.add(parts.payload);
    else requested.set(parts.id, /* @__PURE__ */ new Set([parts.payload]));
  }
  return requested;
}
async function handle_remote_form_post(event, state, id) {
  return record_span({
    name: "sveltekit.remote.form.post",
    attributes: { "sveltekit.remote.form.post.id": id },
    fn: /* @__PURE__ */ __name((current) => {
      const traced_event = merge_tracing(event, current);
      return with_request_store({
        event: traced_event,
        state
      }, () => handle_remote_form_post_internal(traced_event, state, id));
    }, "fn")
  });
}
async function handle_remote_form_post_internal(event, state, id) {
  const location = get_action_location(event.url);
  const [hash2, name, ...rest] = id.split("/");
  const action_id = rest.join("/");
  const remotes = manifest.remotes;
  const module2 = Object.hasOwn(remotes, hash2) ? await remotes[hash2]() : void 0;
  let form = module2 && Object.hasOwn(module2.default, name) ? module2.default[name] : void 0;
  if (!form) return method_not_allowed_result(event, location);
  if (action_id) form = with_request_store({
    event,
    state
  }, () => form.for(JSON.parse(action_id)));
  try {
    const __ = form.__;
    const { data, meta, form_data } = await deserialize_binary_form(event.request, __.id);
    if (action_id && !("id" in data)) data.id = JSON.parse(decodeURIComponent(action_id));
    await with_request_store({
      event,
      state: {
        ...state,
        is_in_remote_form_or_command: true
      }
    }, () => __.fn(data, meta, form_data));
    return {
      type: "success",
      status: 200,
      location
    };
  } catch (e) {
    return action_error_result(e, location);
  }
}
function has_remote_prefix(url2) {
  return url2.pathname.startsWith(`/${app_dir}/remote/`);
}
function strip_remote_prefix(url2) {
  return url2.pathname.replace(`/${app_dir}/remote/`, "");
}
function get_remote_id(url2) {
  return has_remote_prefix(url2) && strip_remote_prefix(url2);
}
function get_remote_action(url2) {
  return url2.searchParams.get("/remote");
}
function set_fix_stack_trace(fn) {
  fix_stack_trace = fn;
}
function get_source_map(file) {
  if (source_maps.has(file)) return source_maps.get(file);
  try {
    let source;
    let directory = path.dirname(file);
    const code = fs.readFileSync(file, "utf8");
    const url2 = Array.from(code.matchAll(/\/\/[#@]\s*sourceMappingURL=(\S+)/g)).at(-1)?.[1];
    if (url2?.startsWith("data:")) {
      const comma = url2.indexOf(",");
      const metadata = url2.slice(5, comma);
      const data = url2.slice(comma + 1);
      source = metadata.endsWith(";base64") ? Buffer.from(data, "base64").toString() : decodeURIComponent(data);
    } else {
      const map_file = url2 ? path.resolve(path.dirname(file), decodeURIComponent(url2)) : `${file}.map`;
      if (fs.existsSync(map_file)) {
        directory = path.dirname(map_file);
        source = fs.readFileSync(map_file, "utf8");
      }
    }
    if (source) {
      const source_map = {
        map: new module.SourceMap(JSON.parse(source)),
        directory
      };
      source_maps.set(file, source_map);
      return source_map;
    }
  } catch {
  }
  source_maps.set(file, null);
  return null;
}
function trace(file, line, column) {
  const source_map = get_source_map(file);
  if (!source_map) return null;
  const entry = source_map.map.findEntry(line, column);
  if (entry && "originalSource" in entry && entry.originalSource && typeof entry.originalLine === "number" && typeof entry.originalColumn === "number") {
    const traced = {
      file: entry.originalSource.startsWith("file:") ? url.fileURLToPath(entry.originalSource) : path.resolve(source_map.directory, entry.originalSource),
      line: entry.originalLine + 1,
      column: entry.originalColumn + 1
    };
    return trace(traced.file, traced.line - 1, traced.column - 1) ?? traced;
  }
  let regions = source_regions.get(file);
  if (!regions) {
    let source2;
    regions = fs.readFileSync(file, "utf8").split("\n").map((line2) => {
      const start = line2.match(/^\/\/#region (.+)$/);
      if (start) source2 = start[1];
      if (line2 === "//#endregion") source2 = void 0;
      return source2;
    });
    source_regions.set(file, regions);
  }
  const source = regions[line];
  if (source) return { file: source };
  return null;
}
function set_read_implementation(read) {
  read_implementation = /* @__PURE__ */ __name((file) => {
    const result = read(file);
    if (result instanceof ReadableStream) return result;
    return stream_from_iterable((async function* () {
      const stream = await result;
      if (stream) yield* stream;
    })());
  }, "read_implementation");
}
function set_manifest(value) {
  manifest = value;
}
function set_hooks(value) {
  hooks = value;
}
var assets, app_dir, symbol, text_encoder2, text_decoder, DATA_SUFFIX, HTML_DATA_SUFFIX, ROUTE_SUFFIX, HTML_ROUTE_SUFFIX, escape_sequence_pattern, internal2, DELETE_KEY, BINARY_FORM_CONTENT_TYPE, BINARY_FORM_VERSION, HEADER_BYTES, LazyFile, path_regex, uneval2, stringify2, parse2, encoders, decoders, has_custom_transporters, INVALIDATED_PARAM, TRAILING_SLASH_PARAM, remote_object, remote_map, remote_set, remote_file, remote_arg_marker, ENDPOINT_METHODS, MUTATIVE_METHODS2, BODY_DEPENDENT_METHODS2, PAGE_METHODS, IN_WEBCONTAINER2, REROUTED_URL_HEADER, KEEP_ALIVE_INTERVAL, fs, url, path, module, cwd, relative, fix_stack_trace, source_maps, source_regions, styleText, read_implementation, manifest, hooks;
var init_internal2 = __esm({
  ".svelte-kit/output/server/chunks/internal.js"() {
    init_shared_warnings();
    init_server_errors();
    init_exports();
    init_internal();
    init_server2();
    init_devalue();
    assets = "";
    app_dir = "_app";
    __name(set_assets, "set_assets");
    symbol = /* @__PURE__ */ Symbol.for("sveltekit.global_state");
    globalThis[symbol] ??= {};
    text_encoder2 = new TextEncoder();
    __name(stream_from_iterable, "stream_from_iterable");
    __name(stream_text, "stream_text");
    text_decoder = new TextDecoder();
    __name(base64_encode, "base64_encode");
    __name(base64_decode, "base64_decode");
    DATA_SUFFIX = "/__data.json";
    HTML_DATA_SUFFIX = ".html__data.json";
    __name(has_data_suffix2, "has_data_suffix");
    __name(add_data_suffix2, "add_data_suffix");
    __name(strip_data_suffix2, "strip_data_suffix");
    ROUTE_SUFFIX = "/__route.js";
    HTML_ROUTE_SUFFIX = ".html__route.js";
    __name(has_resolution_suffix2, "has_resolution_suffix");
    __name(add_resolution_suffix2, "add_resolution_suffix");
    __name(strip_resolution_suffix2, "strip_resolution_suffix");
    __name(form_field_array_conflict, "form_field_array_conflict");
    __name(form_field_duplicate, "form_field_duplicate");
    __name(form_field_forbidden_key, "form_field_forbidden_key");
    __name(form_field_invalid_name, "form_field_invalid_name");
    __name(form_field_unbound, "form_field_unbound");
    __name(invalid_export, "invalid_export");
    __name(invalid_export_location, "invalid_export_location");
    __name(param_matcher_async, "param_matcher_async");
    __name(param_matcher_result_invalid, "param_matcher_result_invalid");
    __name(url_hash_unavailable2, "url_hash_unavailable");
    escape_sequence_pattern = /\[([ux])\+([^\]]+)\]/;
    __name(run_matcher, "run_matcher");
    __name(exec, "exec");
    new RegExp(`${escape_sequence_pattern.source}|${/\[(\[)?(\.\.\.)?([\w-]+?)(?:=([\w-]+))?\]\]?/g.source}`, "g");
    __name(find_route, "find_route");
    internal2 = new URL("a://");
    __name(resolve, "resolve");
    __name(relative_pathname, "relative_pathname");
    __name(normalize_path, "normalize_path");
    __name(decode_pathname, "decode_pathname");
    __name(make_trackable, "make_trackable");
    __name(disable_hash, "disable_hash");
    __name(disable_search, "disable_search");
    __name(allow_nodejs_console_log, "allow_nodejs_console_log");
    __name(noop, "noop");
    __name(once, "once");
    __name(disallow_on_server, "disallow_on_server");
    __name(set_nested_value, "set_nested_value");
    __name(parse_form_key, "parse_form_key");
    __name(coerce_form_value, "coerce_form_value");
    DELETE_KEY = {};
    __name(convert_formdata, "convert_formdata");
    BINARY_FORM_CONTENT_TYPE = "application/x-sveltekit-formdata";
    BINARY_FORM_VERSION = 0;
    HEADER_BYTES = 7;
    __name(deserialize_binary_form, "deserialize_binary_form");
    __name(deserialize_error, "deserialize_error");
    __name(read_range, "read_range");
    LazyFile = class LazyFile2 {
      static {
        __name(this, "LazyFile");
      }
      /** @type {(index: number) => Promise<Uint8Array<ArrayBuffer> | undefined>} */
      #get_chunk;
      /** @type {number} */
      #offset;
      /**
      * @param {string} name
      * @param {string} type
      * @param {number} size
      * @param {number} last_modified
      * @param {(index: number) => Promise<Uint8Array<ArrayBuffer> | undefined>} get_chunk
      * @param {number} offset
      */
      constructor(name, type, size, last_modified, get_chunk, offset) {
        this.name = name;
        this.type = type;
        this.size = size;
        this.lastModified = last_modified;
        this.webkitRelativePath = "";
        this.#get_chunk = get_chunk;
        this.#offset = offset;
        this.arrayBuffer = this.arrayBuffer.bind(this);
        this.bytes = this.bytes.bind(this);
        this.slice = this.slice.bind(this);
        this.stream = this.stream.bind(this);
        this.text = this.text.bind(this);
      }
      /** @type {ArrayBuffer | undefined} */
      #buffer;
      async arrayBuffer() {
        this.#buffer ??= await new Response(this.stream()).arrayBuffer();
        return this.#buffer;
      }
      async bytes() {
        return new Uint8Array(await this.arrayBuffer());
      }
      /**
      * @param {number=} start
      * @param {number=} end
      * @param {string=} contentType
      */
      slice(start = 0, end = this.size, contentType = this.type) {
        if (start < 0) start = Math.max(this.size + start, 0);
        else start = Math.min(start, this.size);
        if (end < 0) end = Math.max(this.size + end, 0);
        else end = Math.min(end, this.size);
        const size = Math.max(end - start, 0);
        return new LazyFile2(this.name, contentType, size, this.lastModified, this.#get_chunk, this.#offset + start);
      }
      stream() {
        const range = read_range(this.#get_chunk, this.#offset, this.size);
        const size = this.size;
        return stream_from_iterable((async function* () {
          let cursor = 0;
          for await (const chunk of range) {
            cursor += chunk.byteLength;
            yield chunk;
          }
          if (cursor < size) throw new Error("incomplete file data");
        })());
      }
      async text() {
        return text_decoder.decode(await this.arrayBuffer());
      }
    };
    path_regex = /^[a-zA-Z_$]\w*(\.[a-zA-Z_$]\w*|\[\d+\])*$/;
    __name(split_path, "split_path");
    __name(check_prototype_pollution, "check_prototype_pollution");
    __name(deep_set, "deep_set");
    __name(negotiate, "negotiate");
    __name(matches_content_type, "matches_content_type");
    __name(is_form_content_type, "is_form_content_type");
    uneval2 = /* @__PURE__ */ __name(() => {
      throw new Error("");
    }, "uneval");
    stringify2 = /* @__PURE__ */ __name(() => {
      throw new Error("");
    }, "stringify");
    parse2 = /* @__PURE__ */ __name(() => {
      throw new Error("");
    }, "parse");
    encoders = {};
    decoders = {};
    has_custom_transporters = false;
    __name(init_transport, "init_transport");
    __name(fetch_cache_url, "fetch_cache_url");
    INVALIDATED_PARAM = "x-sveltekit-invalidated";
    TRAILING_SLASH_PARAM = "x-sveltekit-trailing-slash";
    remote_object = "__skrao";
    remote_map = "__skram";
    remote_set = "__skras";
    remote_file = "__skraf";
    remote_arg_marker = Symbol(remote_object);
    __name(create_remote_arg_revivers, "create_remote_arg_revivers");
    __name(parse_remote_arg, "parse_remote_arg");
    __name(create_remote_key, "create_remote_key");
    __name(split_remote_key, "split_remote_key");
    __name(set_error_stack, "set_error_stack");
    __name(coalesce_to_error, "coalesce_to_error");
    __name(normalize_error, "normalize_error");
    __name(get_status, "get_status");
    __name(handle_error_async_without_async_svelte, "handle_error_async_without_async_svelte");
    __name(handle_error_and_jsonify, "handle_error_and_jsonify");
    __name(log_handle_error_hook_failure, "log_handle_error_hook_failure");
    ENDPOINT_METHODS = [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
      "HEAD",
      "QUERY"
    ];
    MUTATIVE_METHODS2 = [
      "POST",
      "PUT",
      "PATCH",
      "DELETE"
    ];
    BODY_DEPENDENT_METHODS2 = [...MUTATIVE_METHODS2, "QUERY"];
    PAGE_METHODS = [
      "GET",
      "POST",
      "HEAD"
    ];
    import.meta.dirname;
    IN_WEBCONTAINER2 = !!globalThis.process?.versions?.webcontainer;
    REROUTED_URL_HEADER = "x-sveltekit-rerouted-url";
    __name(method_not_allowed, "method_not_allowed");
    __name(allowed_methods, "allowed_methods");
    __name(redirect_response, "redirect_response");
    __name(with_version_header, "with_version_header");
    __name(throw_devalue_error, "throw_devalue_error");
    __name(serialize_uses, "serialize_uses");
    __name(has_prerendered_path, "has_prerendered_path");
    __name(get_node_type, "get_node_type");
    __name(is_action_json_request, "is_action_json_request");
    __name(handle_action_json_request, "handle_action_json_request");
    __name(action_result_json, "action_result_json");
    __name(get_action_location, "get_action_location");
    __name(method_not_allowed_result, "method_not_allowed_result");
    __name(action_error_result, "action_error_result");
    __name(action_json_redirect, "action_json_redirect");
    __name(action_json, "action_json");
    __name(is_action_request, "is_action_request");
    __name(handle_action_request, "handle_action_request");
    __name(check_named_default_separate, "check_named_default_separate");
    __name(call_action, "call_action");
    __name(uneval_action_response, "uneval_action_response");
    __name(try_serialize, "try_serialize");
    KEEP_ALIVE_INTERVAL = 3e4;
    __name(create_live_query_response, "create_live_query_response");
    __name(handle_remote_call, "handle_remote_call");
    __name(handle_remote_call_internal, "handle_remote_call_internal");
    __name(collect_remote_data, "collect_remote_data");
    __name(create_requested_map, "create_requested_map");
    __name(handle_remote_form_post, "handle_remote_form_post");
    __name(handle_remote_form_post_internal, "handle_remote_form_post_internal");
    __name(has_remote_prefix, "has_remote_prefix");
    __name(strip_remote_prefix, "strip_remote_prefix");
    __name(get_remote_id, "get_remote_id");
    __name(get_remote_action, "get_remote_action");
    fs = globalThis.process?.getBuiltinModule?.("node:fs");
    url = globalThis.process?.getBuiltinModule?.("node:url");
    path = globalThis.process?.getBuiltinModule?.("node:path");
    module = globalThis.process?.getBuiltinModule?.("node:module");
    cwd = globalThis.process?.cwd?.();
    relative = cwd ? (file) => path.relative(cwd, file) : (file) => file;
    fix_stack_trace = /* @__PURE__ */ __name((error2) => {
      if (!error2.stack || !fs) return;
      let end = 0;
      set_error_stack(error2, error2.stack.split("\n").map((line, i) => {
        const match = line.match(/^ {4}at.+(file:\/\/\/.*):(\d+):(\d+)(\)?)$/);
        if (!match) {
          if (!line.includes("node:internal/")) end = i + 1;
          return line;
        }
        const file = url.fileURLToPath(match[1]);
        const traced = trace(file, Number(match[2]) - 1, Number(match[3]) - 1);
        if (!/[\\/]node_modules[\\/]/.test(traced?.file ?? file)) end = i + 1;
        if (traced?.line) {
          const location = `${match[1]}:${match[2]}:${match[3]}`;
          const original = `${relative(traced.file)}:${traced.line}:${traced.column}`;
          return line.replace(location, original);
        }
        if (traced) return `${line.replace(match[1], relative(file))} [${traced.file}]`;
        return line;
      }).slice(0, end).join("\n"));
    }, "fix_stack_trace");
    __name(set_fix_stack_trace, "set_fix_stack_trace");
    source_maps = /* @__PURE__ */ new Map();
    source_regions = /* @__PURE__ */ new Map();
    __name(get_source_map, "get_source_map");
    __name(trace, "trace");
    styleText = globalThis.process?.getBuiltinModule?.("node:util")?.styleText ?? ((_format, text2) => text2);
    read_implementation = false;
    manifest = false;
    hooks = false;
    __name(set_read_implementation, "set_read_implementation");
    __name(set_manifest, "set_manifest");
    __name(set_hooks, "set_hooks");
  }
});

// .svelte-kit/output/server/chunks/config.js
function set_env(env2) {
}
var explicit_public_env, rendered_env;
var init_config = __esm({
  ".svelte-kit/output/server/chunks/config.js"() {
    explicit_public_env = {};
    rendered_env = {};
    __name(set_env, "set_env");
  }
});

// node_modules/clsx/dist/clsx.mjs
function r(e) {
  var t2, f, n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e) if (Array.isArray(e)) {
    var o = e.length;
    for (t2 = 0; t2 < o; t2++) e[t2] && (f = r(e[t2])) && (n && (n += " "), n += f);
  } else for (f in e) e[f] && (n && (n += " "), n += f);
  return n;
}
function clsx() {
  for (var e, t2, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t2 = r(e)) && (n && (n += " "), n += t2);
  return n;
}
var init_clsx = __esm({
  "node_modules/clsx/dist/clsx.mjs"() {
    __name(r, "r");
    __name(clsx, "clsx");
  }
});

// .svelte-kit/output/server/chunks/server2.js
function escape_html(value, is_attr) {
  const str = String(value ?? "");
  const pattern2 = is_attr ? ATTR_REGEX : CONTENT_REGEX;
  pattern2.lastIndex = 0;
  let escaped2 = "";
  let last = 0;
  while (pattern2.test(str)) {
    const i = pattern2.lastIndex - 1;
    const ch = str[i];
    escaped2 += str.substring(last, i) + (ch === "&" ? "&amp;" : ch === '"' ? "&quot;" : "&lt;");
    last = i + 1;
  }
  return escaped2 + str.substring(last);
}
function deferred() {
  var resolve2;
  var reject;
  return {
    promise: new Promise((res, rej) => {
      resolve2 = res;
      reject = rej;
    }),
    resolve: resolve2,
    reject
  };
}
function attr(name, value, is_boolean = false) {
  if (name === "hidden" && value !== "until-found") is_boolean = true;
  if (value == null || is_boolean && !value && value !== "") return "";
  const normalized = has_own_property.call(replacements, name) && replacements[name].get(value) || value;
  return ` ${name}${is_boolean ? `=""` : `="${escape_html(normalized, true)}"`}`;
}
function clsx$1(value) {
  if (typeof value === "object") return clsx(value);
  else return value ?? "";
}
function to_class(value, hash2, directives) {
  var classname = value == null ? "" : "" + value;
  if (hash2) classname = classname ? classname + " " + hash2 : hash2;
  if (directives) {
    for (var key of Object.keys(directives)) if (directives[key]) classname = classname ? classname + " " + key : key;
    else if (classname.length) {
      var len = key.length;
      var a = 0;
      while ((a = classname.indexOf(key, a)) >= 0) {
        var b = a + len;
        if ((a === 0 || whitespace.includes(classname[a - 1])) && (b === classname.length || whitespace.includes(classname[b]))) classname = (a === 0 ? "" : classname.substring(0, a)) + classname.substring(b + 1);
        else a = b;
      }
    }
  }
  return classname === "" ? null : classname;
}
function append_styles(styles, important = false) {
  var separator = important ? " !important;" : ";";
  var css = "";
  for (var key of Object.keys(styles)) {
    var value = styles[key];
    if (value != null && value !== "") css += " " + key + ": " + value + separator;
  }
  return css;
}
function to_css_name(name) {
  if (name[0] !== "-" || name[1] !== "-") return name.toLowerCase();
  return name;
}
function to_style(value, styles) {
  if (styles) {
    var new_style = "";
    var normal_styles;
    var important_styles;
    if (Array.isArray(styles)) {
      normal_styles = styles[0];
      important_styles = styles[1];
    } else normal_styles = styles;
    if (value) {
      value = String(value).replaceAll(/\/\*.*?\*\//g, "").trim();
      var in_str = false;
      var in_apo = 0;
      var in_comment = false;
      var reserved_names = [];
      if (normal_styles) reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
      if (important_styles) reserved_names.push(...Object.keys(important_styles).map(to_css_name));
      var start_index = 0;
      var name_index = -1;
      const len = value.length;
      for (var i = 0; i < len; i++) {
        var c = value[i];
        if (in_comment) {
          if (c === "/" && value[i - 1] === "*") in_comment = false;
        } else if (in_str) {
          if (in_str === c) in_str = false;
        } else if (c === "/" && value[i + 1] === "*") in_comment = true;
        else if (c === '"' || c === "'") in_str = c;
        else if (c === "(") in_apo++;
        else if (c === ")") in_apo--;
        if (!in_comment && in_str === false && in_apo === 0) {
          if (c === ":" && name_index === -1) name_index = i;
          else if (c === ";" || i === len - 1) {
            if (name_index !== -1) {
              var name = to_css_name(value.substring(start_index, name_index).trim());
              if (!reserved_names.includes(name)) {
                if (c !== ";") i++;
                var property = value.substring(start_index, i).trim();
                new_style += " " + property + ";";
              }
            }
            start_index = i + 1;
            name_index = -1;
          }
        }
      }
    }
    if (normal_styles) new_style += append_styles(normal_styles);
    if (important_styles) new_style += append_styles(important_styles, true);
    new_style = new_style.trim();
    return new_style === "" ? null : new_style;
  }
  return value == null ? null : String(value);
}
function lifecycle_outside_component(name) {
  throw new Error(`https://svelte.dev/e/lifecycle_outside_component`);
}
function get_parent_context(context3) {
  let parent = context3.p;
  while (parent !== null && parent.c === null) parent = parent.p;
  return parent?.c ?? null;
}
function get_or_init_context_map(context3, name) {
  if (context3 === null) lifecycle_outside_component(name);
  return context3.c ??= new Map(get_parent_context(context3) || void 0);
}
function is_boolean_attribute(name) {
  return DOM_BOOLEAN_ATTRIBUTES.includes(name);
}
function async_local_storage_unavailable() {
  const error2 = /* @__PURE__ */ new Error(`async_local_storage_unavailable
The node API \`AsyncLocalStorage\` is not available, but is required to use async server rendering.
https://svelte.dev/e/async_local_storage_unavailable`);
  error2.name = "Svelte error";
  throw error2;
}
function await_invalid() {
  const error2 = /* @__PURE__ */ new Error(`await_invalid
Encountered asynchronous work while rendering synchronously.
https://svelte.dev/e/await_invalid`);
  error2.name = "Svelte error";
  throw error2;
}
function html_deprecated() {
  const error2 = /* @__PURE__ */ new Error(`html_deprecated
The \`html\` property of server render results has been deprecated. Use \`body\` instead.
https://svelte.dev/e/html_deprecated`);
  error2.name = "Svelte error";
  throw error2;
}
function invalid_csp() {
  const error2 = /* @__PURE__ */ new Error(`invalid_csp
\`csp.nonce\` was set while \`csp.hash\` was \`true\`. These options cannot be used simultaneously.
https://svelte.dev/e/invalid_csp`);
  error2.name = "Svelte error";
  throw error2;
}
function invalid_id_prefix() {
  const error2 = /* @__PURE__ */ new Error(`invalid_id_prefix
The \`idPrefix\` option cannot include \`--\`.
https://svelte.dev/e/invalid_id_prefix`);
  error2.name = "Svelte error";
  throw error2;
}
function server_context_required() {
  const error2 = /* @__PURE__ */ new Error(`server_context_required
Could not resolve \`render\` context.
https://svelte.dev/e/server_context_required`);
  error2.name = "Svelte error";
  throw error2;
}
function set_ssr_context(v) {
  ssr_context = v;
}
function getContext(key) {
  return get_or_init_context_map(ssr_context, "getContext").get(key);
}
function push(fn) {
  ssr_context = {
    p: ssr_context,
    c: null,
    r: null,
    i: false
  };
}
function pop() {
  ssr_context = ssr_context.p;
}
function unresolved_hydratable(key, stack) {
  console.warn(`https://svelte.dev/e/unresolved_hydratable`);
}
function get_render_context() {
  const store = context ?? als2?.getStore();
  if (!store) server_context_required();
  return store;
}
async function with_render_context(fn) {
  context = { hydratable: {
    lookup: /* @__PURE__ */ new Map(),
    comparisons: [],
    unresolved_promises: /* @__PURE__ */ new Map()
  } };
  if (in_webcontainer()) {
    const { promise, resolve: resolve2 } = deferred();
    const previous_render = current_render;
    current_render = promise;
    await previous_render;
    return fn().finally(resolve2);
  }
  try {
    if (als2 === null) async_local_storage_unavailable();
    return als2.run(context, fn);
  } finally {
    context = null;
  }
}
function init_render_context() {
  als_import ??= import("node:async_hooks").then((hooks2) => {
    als2 = new hooks2.AsyncLocalStorage();
  }).then(noop2, noop2);
  return als_import;
}
function in_webcontainer() {
  return !!globalThis.process?.versions?.webcontainer;
}
async function sha256(data) {
  text_encoder3 ??= new TextEncoder();
  crypto2 ??= globalThis.crypto?.subtle?.digest ? globalThis.crypto : (await obfuscated_import("node:crypto")).webcrypto;
  return base64_encode2(await crypto2.subtle.digest("SHA-256", text_encoder3.encode(data)));
}
function base64_encode2(bytes) {
  if (globalThis.Buffer) return globalThis.Buffer.from(bytes).toString("base64");
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}
function render(component4, options2 = {}) {
  if (options2.csp?.hash && options2.csp.nonce) invalid_csp();
  return Renderer.render(component4, options2);
}
function head(hash2, renderer, fn) {
  renderer.head((renderer2) => {
    renderer2.push(`<!--${hash2}-->`);
    renderer2.child(fn);
    renderer2.push(EMPTY_COMMENT);
  });
}
function attributes(attrs, css_hash, classes, styles, flags = 0) {
  if (styles) attrs.style = to_style(attrs.style, styles);
  if (attrs.class) attrs.class = clsx$1(attrs.class);
  if (css_hash || classes) attrs.class = to_class(attrs.class, css_hash, classes);
  let attr_str = "";
  let name;
  const is_html = (flags & 1) === 0;
  const lowercase = (flags & 2) === 0;
  const is_input = (flags & 4) !== 0;
  const names = Object.keys(attrs);
  outer: for (let i = 0; i < names.length; i++) {
    name = names[i];
    if (typeof attrs[name] === "function") continue;
    if (name[0] === "$" && name[1] === "$") continue;
    if (name === "" || INVALID_ATTR_NAME_CHAR_REGEX.test(name)) continue;
    var value = attrs[name];
    var lower = name.toLowerCase();
    if (lowercase) name = lower;
    if (lower.length > 2 && lower.startsWith("on")) continue;
    if (is_input) {
      if (name === "defaultvalue" || name === "defaultchecked") {
        name = name === "defaultvalue" ? "value" : "checked";
        if (name in attrs) continue;
        for (let j = 0; j < names.length; j++) if (names[j].toLowerCase() === name) continue outer;
      }
    }
    attr_str += attr(name, value, is_html && is_boolean_attribute(name));
  }
  return attr_str;
}
function stringify3(value) {
  return typeof value === "string" ? value : value == null ? "" : value + "";
}
function attr_class(value, hash2, directives) {
  var result = to_class(value, hash2, directives);
  return result ? ` class="${escape_html(result, true)}"` : "";
}
function attr_style(value, directives) {
  var result = to_style(value, directives);
  return result ? ` style="${escape_html(result, true)}"` : "";
}
function ensure_array_like(array_like_or_iterator) {
  if (array_like_or_iterator) return array_like_or_iterator.length !== void 0 ? array_like_or_iterator : Array.from(array_like_or_iterator);
  return [];
}
function once2(get_value) {
  let value = UNINITIALIZED;
  return () => {
    if (value === UNINITIALIZED) value = get_value();
    return value;
  };
}
function derived(fn) {
  const get_value = ssr_context === null ? fn : once2(fn);
  let updated_value;
  return function(new_value) {
    if (arguments.length === 0) return updated_value ?? get_value();
    updated_value = new_value;
    return updated_value;
  };
}
var UNINITIALIZED, ATTR_REGEX, CONTENT_REGEX, is_array, has_own_property, noop2, replacements, whitespace, STALE_REACTION, async_mode_flag, BLOCK_OPEN, BLOCK_CLOSE, EMPTY_COMMENT, DOM_BOOLEAN_ATTRIBUTES, ssr_context, current_render, context, als2, als_import, text_encoder3, crypto2, obfuscated_import, RenderResult, Renderer, SSRState, INVALID_ATTR_NAME_CHAR_REGEX;
var init_server22 = __esm({
  ".svelte-kit/output/server/chunks/server2.js"() {
    init_devalue();
    init_clsx();
    UNINITIALIZED = /* @__PURE__ */ Symbol("uninitialized");
    ATTR_REGEX = /[&"<]/g;
    CONTENT_REGEX = /[&<]/g;
    __name(escape_html, "escape_html");
    is_array = Array.isArray;
    Array.prototype.indexOf;
    Array.prototype.includes;
    Array.prototype;
    has_own_property = Object.prototype.hasOwnProperty;
    noop2 = /* @__PURE__ */ __name(() => {
    }, "noop");
    __name(deferred, "deferred");
    replacements = { translate: /* @__PURE__ */ new Map([[true, "yes"], [false, "no"]]) };
    __name(attr, "attr");
    __name(clsx$1, "clsx$1");
    whitespace = [..." 	\n\r\f\xA0\v\uFEFF"];
    __name(to_class, "to_class");
    __name(append_styles, "append_styles");
    __name(to_css_name, "to_css_name");
    __name(to_style, "to_style");
    STALE_REACTION = new class StaleReactionError extends Error {
      static {
        __name(this, "StaleReactionError");
      }
      name = "StaleReactionError";
      message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
    }();
    globalThis.document?.contentType;
    __name(lifecycle_outside_component, "lifecycle_outside_component");
    async_mode_flag = false;
    __name(get_parent_context, "get_parent_context");
    __name(get_or_init_context_map, "get_or_init_context_map");
    BLOCK_OPEN = `<!--[-->`;
    BLOCK_CLOSE = `<!--]-->`;
    EMPTY_COMMENT = `<!---->`;
    DOM_BOOLEAN_ATTRIBUTES = [
      "allowfullscreen",
      "async",
      "autofocus",
      "autoplay",
      "checked",
      "controls",
      "default",
      "disabled",
      "formnovalidate",
      "indeterminate",
      "inert",
      "ismap",
      "loop",
      "multiple",
      "muted",
      "nomodule",
      "novalidate",
      "open",
      "playsinline",
      "readonly",
      "required",
      "reversed",
      "seamless",
      "selected",
      "webkitdirectory",
      "defer",
      "disablepictureinpicture",
      "disableremoteplayback"
    ];
    __name(is_boolean_attribute, "is_boolean_attribute");
    [...DOM_BOOLEAN_ATTRIBUTES];
    __name(async_local_storage_unavailable, "async_local_storage_unavailable");
    __name(await_invalid, "await_invalid");
    __name(html_deprecated, "html_deprecated");
    __name(invalid_csp, "invalid_csp");
    __name(invalid_id_prefix, "invalid_id_prefix");
    __name(server_context_required, "server_context_required");
    ssr_context = null;
    __name(set_ssr_context, "set_ssr_context");
    __name(getContext, "getContext");
    __name(push, "push");
    __name(pop, "pop");
    __name(unresolved_hydratable, "unresolved_hydratable");
    current_render = null;
    context = null;
    __name(get_render_context, "get_render_context");
    __name(with_render_context, "with_render_context");
    als2 = null;
    als_import = null;
    __name(init_render_context, "init_render_context");
    __name(in_webcontainer, "in_webcontainer");
    obfuscated_import = /* @__PURE__ */ __name((module_name) => import(
      /* @vite-ignore */
      module_name
    ), "obfuscated_import");
    __name(sha256, "sha256");
    __name(base64_encode2, "base64_encode");
    RenderResult = class {
      static {
        __name(this, "RenderResult");
      }
      /** @type {() => AccumulatedContent} */
      #render;
      /** @type {() => Promise<AccumulatedContent & { hashes: { script: Sha256Source[] } }>} */
      #render_async;
      /** @type {AccumulatedContent | undefined} */
      #sync;
      /** @type {{ script: '' }} */
      #hashes = { script: "" };
      /** @type {Promise<AccumulatedContent & { hashes: { script: Sha256Source[] } }> | undefined} */
      #promise;
      /**
      * @param {() => AccumulatedContent} render
      * @param {() => Promise<AccumulatedContent & { hashes: { script: Sha256Source[] } }>} render_async
      */
      constructor(render2, render_async) {
        this.#render = render2;
        this.#render_async = render_async;
      }
      #get() {
        return this.#sync ??= this.#render();
      }
      get html() {
        return this.#get().body;
      }
      get head() {
        return this.#get().head;
      }
      get body() {
        return this.#get().body;
      }
      get hashes() {
        return this.#hashes;
      }
      /**
      * This is not type-safe, but honestly it's the best I can do right now, and it's a straightforward function.
      *
      * @template TResult1
      * @template [TResult2=never]
      * @param {(value: SyncRenderOutput) => TResult1} onfulfilled
      * @param {(reason: unknown) => TResult2} onrejected
      */
      then(onfulfilled, onrejected) {
        if (!async_mode_flag) {
          const result = this.#get();
          const user_result = onfulfilled({
            head: result.head,
            body: result.body,
            html: result.body,
            hashes: { script: [] }
          });
          return Promise.resolve(user_result);
        }
        this.#promise ??= this.#render_async().then((result) => {
          Object.defineProperty(result, "html", { get: /* @__PURE__ */ __name(() => {
            html_deprecated();
          }, "get") });
          return result;
        });
        return this.#promise.then((result) => onfulfilled(result), onrejected);
      }
    };
    Renderer = class Renderer2 {
      static {
        __name(this, "Renderer");
      }
      /**
      * The contents of the renderer.
      * @type {RendererItem[]}
      */
      #out = [];
      /**
      * Any `onDestroy` callbacks registered during execution of this renderer.
      * @type {(() => void)[] | undefined}
      */
      #on_destroy = void 0;
      /**
      * Whether this renderer is a component body.
      * @type {boolean}
      */
      #is_component_body = false;
      /**
      * If set, this renderer is an error boundary. When async collection
      * of the children fails, the failed snippet is rendered instead.
      * @type {{
      * 	failed: (renderer: Renderer, error: unknown, reset: () => void) => void;
      * 	transformError: (error: unknown) => unknown;
      * 	context: SSRContext | null;
      * } | null}
      */
      #boundary = null;
      /**
      * The type of string content that this renderer is accumulating.
      * @type {RendererType}
      */
      type;
      /** @type {Renderer | undefined} */
      #parent;
      /**
      * Asynchronous work associated with this renderer
      * @type {Promise<void> | undefined}
      */
      promise = void 0;
      /**
      * State which is associated with the content tree as a whole.
      * It will be re-exposed, uncopied, on all children.
      * @type {SSRState}
      * @readonly
      */
      global;
      /**
      * State that is local to the branch it is declared in.
      * It will be shallow-copied to all children.
      *
      * @type {{ select_value: any, multiple: boolean }}
      */
      local;
      /**
      * @param {SSRState} global
      * @param {Renderer | undefined} [parent]
      */
      constructor(global, parent) {
        this.#parent = parent;
        this.global = global;
        this.local = parent ? { ...parent.local } : {
          select_value: void 0,
          multiple: false
        };
        this.type = parent ? parent.type : "body";
      }
      /**
      * @param {(renderer: Renderer) => void} fn
      */
      head(fn) {
        const head2 = new Renderer2(this.global, this);
        head2.type = "head";
        this.#out.push(head2);
        head2.child(fn);
      }
      /**
      * @param {Array<Promise<void>>} blockers
      * @param {(renderer: Renderer) => void} fn
      */
      async_block(blockers, fn) {
        this.#out.push(BLOCK_OPEN);
        this.async(blockers, fn);
        this.#out.push(BLOCK_CLOSE);
      }
      /**
      * @param {Array<Promise<void>>} blockers
      * @param {(renderer: Renderer) => void} fn
      */
      async(blockers, fn) {
        let callback = fn;
        if (blockers.length > 0) {
          const context3 = ssr_context;
          callback = /* @__PURE__ */ __name((renderer) => {
            return Promise.all(blockers).then(() => {
              const previous_context = ssr_context;
              try {
                set_ssr_context(context3);
                return fn(renderer);
              } finally {
                set_ssr_context(previous_context);
              }
            });
          }, "callback");
        }
        this.child(callback);
      }
      /**
      * @param {Array<() => void>} thunks
      */
      run(thunks) {
        const context3 = ssr_context;
        let promise = Promise.resolve(thunks[0]());
        const promises = [promise];
        if (context3 !== null && thunks.length > 1) context3.i = true;
        for (const fn of thunks.slice(1)) {
          promise = promise.then(() => {
            const previous_context = ssr_context;
            set_ssr_context(context3);
            try {
              return fn();
            } finally {
              set_ssr_context(previous_context);
            }
          });
          promises.push(promise);
        }
        promise.catch(noop2);
        this.promise = this.global.track(promise);
        return promises;
      }
      /**
      * @param {(renderer: Renderer) => MaybePromise<void>} fn
      */
      child_block(fn) {
        this.#out.push(BLOCK_OPEN);
        this.child(fn);
        this.#out.push(BLOCK_CLOSE);
      }
      /**
      * Create a child renderer. The child renderer inherits the state from the parent,
      * but has its own content.
      * @param {(renderer: Renderer) => MaybePromise<void>} fn
      */
      child(fn) {
        const child = new Renderer2(this.global, this);
        this.#out.push(child);
        const parent = ssr_context;
        set_ssr_context({
          ...ssr_context,
          p: parent,
          c: null,
          r: child,
          i: ssr_context?.i ?? false
        });
        const result = fn(child);
        set_ssr_context(parent);
        if (result instanceof Promise) {
          result.catch(noop2);
          result.finally(() => set_ssr_context(null)).catch(noop2);
          if (child.global.mode === "sync") await_invalid();
          child.promise = child.global.track(result);
        }
        return child;
      }
      /**
      * Render children inside an error boundary. If the children throw and the API-level
      * `transformError` transform handles the error (doesn't re-throw), the `failed` snippet is
      * rendered instead. Otherwise the error propagates.
      *
      * @param {{ failed?: (renderer: Renderer, error: unknown, reset: () => void) => void }} props
      * @param {(renderer: Renderer) => MaybePromise<void>} children_fn
      */
      boundary(props, children_fn) {
        const child = new Renderer2(this.global, this);
        this.#out.push(child);
        const parent_context = ssr_context;
        if (props.failed) child.#boundary = {
          failed: props.failed,
          transformError: this.global.transformError,
          context: parent_context
        };
        set_ssr_context({
          ...ssr_context,
          p: parent_context,
          c: null,
          r: child,
          i: ssr_context?.i ?? false
        });
        try {
          const result = children_fn(child);
          set_ssr_context(parent_context);
          if (result instanceof Promise) {
            if (child.global.mode === "sync") await_invalid();
            result.catch(noop2);
            child.promise = child.global.track(result);
          }
        } catch (error2) {
          set_ssr_context(parent_context);
          const failed_snippet = props.failed;
          if (!failed_snippet) throw error2;
          const result = this.global.transformError(error2);
          child.#out.length = 0;
          child.#boundary = null;
          if (result instanceof Promise) {
            if (this.global.mode === "sync") await_invalid();
            child.promise = child.global.track(
              /** @type {Promise<unknown>} */
              result.then((transformed) => {
                set_ssr_context(parent_context);
                child.#out.push(Renderer2.#serialize_failed_boundary(transformed));
                failed_snippet(child, transformed, noop2);
                child.#out.push(BLOCK_CLOSE);
              })
            );
            child.promise.catch(noop2);
          } else {
            child.#out.push(Renderer2.#serialize_failed_boundary(result));
            failed_snippet(child, result, noop2);
            child.#out.push(BLOCK_CLOSE);
          }
        }
      }
      /**
      * Create a component renderer. The component renderer inherits the state from the parent,
      * but has its own content. It is treated as an ordering boundary for ondestroy callbacks.
      * @param {(renderer: Renderer) => MaybePromise<void>} fn
      * @param {Function} [component_fn]
      * @returns {void}
      */
      component(fn, component_fn) {
        push(component_fn);
        this.child((renderer) => {
          renderer.#is_component_body = true;
          return fn(renderer);
        });
        pop();
      }
      /**
      * @param {Record<string, any>} attrs
      * @param {(renderer: Renderer) => void} fn
      * @param {string | undefined} [css_hash]
      * @param {Record<string, boolean> | undefined} [classes]
      * @param {Record<string, string> | undefined} [styles]
      * @param {number | undefined} [flags]
      * @param {boolean | undefined} [is_rich]
      * @returns {void}
      */
      select(attrs, fn, css_hash, classes, styles, flags, is_rich) {
        const { value, defaultValue, ...select_attrs } = attrs;
        if (select_attrs.multiple === "") select_attrs.multiple = true;
        this.push(`<select${attributes(select_attrs, css_hash, classes, styles, flags)}>`);
        this.child((renderer) => {
          renderer.local.select_value = value === void 0 ? defaultValue : value;
          renderer.local.multiple = !!select_attrs.multiple;
          fn(renderer);
        });
        this.push(`${is_rich ? "<!>" : ""}</select>`);
      }
      /**
      * @param {Record<string, any>} attrs
      * @param {string | number | boolean | ((renderer: Renderer) => void)} body
      * @param {string | undefined} [css_hash]
      * @param {Record<string, boolean> | undefined} [classes]
      * @param {Record<string, string> | undefined} [styles]
      * @param {number | undefined} [flags]
      * @param {boolean | undefined} [is_rich]
      */
      option(attrs, body, css_hash, classes, styles, flags, is_rich) {
        this.#out.push(`<option${attributes(attrs, css_hash, classes, styles, flags)}`);
        const close = /* @__PURE__ */ __name((renderer, value, { head: head2, body: body2 }) => {
          if (has_own_property.call(attrs, "value")) value = attrs.value;
          var select_value = this.local.select_value;
          if (this.local.multiple && is_array(select_value) ? select_value.includes(value) : value === select_value) renderer.#out.push(' selected=""');
          renderer.#out.push(`>${body2}${is_rich ? "<!>" : ""}</option>`);
          if (head2) renderer.head((child) => child.push(head2));
        }, "close");
        if (typeof body === "function") this.child((renderer) => {
          const r2 = new Renderer2(this.global, this);
          body(r2);
          if (this.global.mode === "async") return r2.#collect_content_async().then((content) => {
            close(renderer, content.body.replaceAll("<!---->", ""), content);
          });
          else {
            const content = r2.#collect_content();
            close(renderer, content.body.replaceAll("<!---->", ""), content);
          }
        });
        else close(this, body, { body: escape_html(body) });
      }
      /**
      * @param {(renderer: Renderer) => void} fn
      */
      title(fn) {
        const path2 = this.get_path();
        const close = /* @__PURE__ */ __name((head2) => {
          this.global.set_title(head2, path2);
        }, "close");
        this.child((renderer) => {
          const r2 = new Renderer2(renderer.global, renderer);
          fn(r2);
          if (renderer.global.mode === "async") return r2.#collect_content_async().then((content) => {
            close(content.head);
          });
          else {
            const content = r2.#collect_content();
            close(content.head);
          }
        });
      }
      /**
      * @param {string | (() => Promise<string>)} content
      */
      push(content) {
        if (typeof content === "function") this.child(async (renderer) => renderer.push(await content()));
        else this.#out.push(content);
      }
      /**
      * @param {() => void} fn
      */
      on_destroy(fn) {
        (this.#on_destroy ??= []).push(fn);
      }
      /**
      * @returns {number[]}
      */
      get_path() {
        return this.#parent ? [...this.#parent.get_path(), this.#parent.#out.indexOf(this)] : [];
      }
      /**
      * @deprecated this is needed for legacy component bindings
      */
      copy() {
        const copy = new Renderer2(this.global, this.#parent);
        copy.type = this.type;
        copy.#out = this.#out.map((item) => item instanceof Renderer2 ? item.copy() : item);
        copy.promise = this.promise;
        return copy;
      }
      /**
      * @param {Renderer} other
      * @deprecated this is needed for legacy component bindings
      */
      subsume(other) {
        if (this.global.mode !== other.global.mode) throw new Error("invariant: A renderer cannot switch modes. If you're seeing this, there's a compiler bug. File an issue!");
        this.local = other.local;
        this.#out = other.#out.map((item, i) => {
          const current = this.#out[i];
          if (current instanceof Renderer2 && item instanceof Renderer2) {
            current.subsume(item);
            return current;
          }
          return item;
        });
        this.promise = other.promise;
        this.type = other.type;
      }
      get length() {
        return this.#out.length;
      }
      /**
      * Creates the hydration comment that marks the start of a failed boundary.
      * The error is JSON-serialized and embedded inside an HTML comment for the client
      * to parse during hydration. The JSON is escaped to prevent `-->` or `<!--` sequences
      * from breaking out of the comment (XSS). Uses unicode escapes which `JSON.parse()`
      * handles transparently.
      * @param {unknown} error
      * @returns {string}
      */
      static #serialize_failed_boundary(error2) {
        return `<!--[?${JSON.stringify(error2).replace(/>/g, "\\u003e").replace(/</g, "\\u003c")}-->`;
      }
      /**
      * Only available on the server and when compiling with the `server` option.
      * Takes a component and returns an object with `body` and `head` properties on it, which you can use to populate the HTML when server-rendering your app.
      * @template {Record<string, any>} Props
      * @param {Component<Props>} component
      * @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp }} [options]
      * @returns {RenderOutput}
      */
      static render(component4, options2 = {}) {
        return new RenderResult(() => Renderer2.#render(component4, options2), () => init_render_context().then(() => with_render_context(() => Renderer2.#render_async(component4, options2))));
      }
      /**
      * Collect all of the `onDestroy` callbacks registered during rendering. In an async context, this is only safe to call
      * after awaiting `collect_async`.
      *
      * Child renderers are "porous" and don't affect execution order, but component body renderers
      * create ordering boundaries. Within a renderer, callbacks run in order until hitting a component boundary.
      * @returns {Iterable<() => void>}
      */
      *#collect_on_destroy() {
        for (const component4 of this.#traverse_components()) yield* component4.#collect_ondestroy();
      }
      /**
      * Performs a depth-first search of renderers, yielding the deepest components first, then additional components as we backtrack up the tree.
      * @returns {Iterable<Renderer>}
      */
      *#traverse_components() {
        for (const child of this.#out) if (typeof child !== "string") yield* child.#traverse_components();
        if (this.#is_component_body) yield this;
      }
      /**
      * @returns {Iterable<() => void>}
      */
      *#collect_ondestroy() {
        if (this.#on_destroy) for (const fn of this.#on_destroy) yield fn;
        for (const child of this.#out) if (child instanceof Renderer2 && !child.#is_component_body) yield* child.#collect_ondestroy();
      }
      /**
      * Runs every `onDestroy` callback in this renderer tree. On a failed render,
      * cleanup errors are suppressed so they do not mask the render error.
      * @param {boolean} suppress_errors
      */
      #run_on_destroy(suppress_errors) {
        let first_error;
        let has_error = false;
        for (const cleanup of this.#collect_on_destroy()) try {
          cleanup();
        } catch (error2) {
          if (!suppress_errors && !has_error) {
            first_error = error2;
            has_error = true;
          }
        }
        if (has_error) throw first_error;
      }
      /**
      * @param {'sync' | 'async'} mode
      * @param {{ idPrefix?: string; csp?: Csp; transformError?: (error: unknown) => unknown }} options
      * @returns {Renderer}
      */
      static #create(mode, options2) {
        if (options2.idPrefix?.includes("--")) invalid_id_prefix();
        return new Renderer2(new SSRState(mode, options2.idPrefix ? options2.idPrefix + "-" : "", options2.csp, options2.transformError));
      }
      /**
      * Render a component. Throws if any of the children are performing asynchronous work.
      *
      * @template {Record<string, any>} Props
      * @param {Component<Props>} component
      * @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string }} options
      * @returns {AccumulatedContent}
      */
      static #render(component4, options2) {
        var previous_context = ssr_context;
        const renderer = Renderer2.#create("sync", options2);
        let result;
        let render_error;
        let failed = false;
        try {
          try {
            Renderer2.#open_render(renderer, component4, options2);
            result = Renderer2.#close_render(renderer.#collect_content(), renderer);
          } catch (error2) {
            render_error = error2;
            failed = true;
          }
          renderer.#run_on_destroy(failed);
          if (failed) throw render_error;
          return result;
        } finally {
          renderer.global.abort();
          set_ssr_context(previous_context);
        }
      }
      /**
      * Render a component.
      *
      * @template {Record<string, any>} Props
      * @param {Component<Props>} component
      * @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp }} options
      * @returns {Promise<AccumulatedContent & { hashes: { script: Sha256Source[] } }>}
      */
      static async #render_async(component4, options2) {
        const previous_context = ssr_context;
        const renderer = Renderer2.#create("async", options2);
        let result;
        let render_error;
        let failed = false;
        try {
          try {
            Renderer2.#open_render(renderer, component4, options2);
            const content = await renderer.#collect_content_async();
            const hydratables = await renderer.#collect_hydratables();
            if (hydratables !== null) content.head = hydratables + content.head;
            result = Renderer2.#close_render(content, renderer);
          } catch (error2) {
            render_error = error2;
            failed = true;
            renderer.global.abort();
            await renderer.global.settle();
          }
          renderer.#run_on_destroy(failed);
          if (failed) throw render_error;
          return result;
        } finally {
          set_ssr_context(previous_context);
          renderer.global.abort();
        }
      }
      /**
      * Collect all of the code from the `out` array and return it as a string, or a promise resolving to a string.
      * @param {AccumulatedContent} content
      * @returns {AccumulatedContent}
      */
      #collect_content(content = {
        head: "",
        body: ""
      }) {
        for (const item of this.#out) if (typeof item === "string") content[this.type] += item;
        else if (item instanceof Renderer2) item.#collect_content(content);
        return content;
      }
      /**
      * Collect all of the code from the `out` array and return it as a string.
      * @param {AccumulatedContent} content
      * @returns {Promise<AccumulatedContent>}
      */
      async #collect_content_async(content = {
        head: "",
        body: ""
      }) {
        await this.promise;
        for (const item of this.#out) if (typeof item === "string") content[this.type] += item;
        else if (item instanceof Renderer2) {
          if (item.#boundary) {
            const boundary_content = {
              head: "",
              body: ""
            };
            try {
              await item.#collect_content_async(boundary_content);
              content.head += boundary_content.head;
              content.body += boundary_content.body;
            } catch (error2) {
              const { context: context3, failed, transformError } = item.#boundary;
              set_ssr_context(context3);
              let promise = transformError(error2);
              set_ssr_context(null);
              let transformed = await promise;
              set_ssr_context(context3);
              const failed_renderer = new Renderer2(item.global, item);
              failed_renderer.type = item.type;
              failed_renderer.#out.push(Renderer2.#serialize_failed_boundary(transformed));
              failed(failed_renderer, transformed, noop2);
              failed_renderer.#out.push(BLOCK_CLOSE);
              await failed_renderer.#collect_content_async(content);
            }
          } else await item.#collect_content_async(content);
        }
        return content;
      }
      async #collect_hydratables() {
        const ctx = get_render_context().hydratable;
        for (const [_, key] of ctx.unresolved_promises) unresolved_hydratable(key, ctx.lookup.get(key)?.stack ?? "<missing stack trace>");
        for (const comparison of ctx.comparisons) await comparison;
        return await this.#hydratable_block(ctx);
      }
      /**
      * @template {Record<string, any>} Props
      * @param {Renderer} renderer
      * @param {import('svelte').Component<Props>} component
      * @param {{ props?: Omit<Props, '$$slots' | '$$events'>; context?: Map<any, any>; idPrefix?: string; csp?: Csp; transformError?: (error: unknown) => unknown }} options
      * @returns {void}
      */
      static #open_render(renderer, component4, options2) {
        var previous_context = ssr_context;
        try {
          set_ssr_context({
            p: null,
            c: options2.context ?? null,
            r: renderer,
            i: false
          });
          renderer.push(BLOCK_OPEN);
          component4(renderer, options2.props ?? {});
          renderer.push(BLOCK_CLOSE);
        } finally {
          set_ssr_context(previous_context);
        }
      }
      /**
      * @param {AccumulatedContent} content
      * @param {Renderer} renderer
      * @returns {AccumulatedContent & { hashes: { script: Sha256Source[] } }}
      */
      static #close_render(content, renderer) {
        let head2 = content.head + renderer.global.get_title();
        let body = content.body;
        for (const { hash: hash2, code } of renderer.global.css) head2 += `<style id="${hash2}">${code}</style>`;
        return {
          head: head2,
          body,
          hashes: { script: renderer.global.csp.script_hashes }
        };
      }
      /**
      * @param {HydratableContext} ctx
      */
      async #hydratable_block(ctx) {
        if (ctx.lookup.size === 0) return null;
        let entries = [];
        let has_promises = false;
        for (const [k, v] of ctx.lookup) {
          if (v.promises) {
            has_promises = true;
            for (const p of v.promises) await p;
          }
          entries.push(`[${uneval(k)},${v.serialized}]`);
        }
        let prelude = `const h = (window.__svelte ??= {}).h ??= new Map();`;
        if (has_promises) prelude = `const r = (v) => Promise.resolve(v);
				${prelude}`;
        const body = `
			{
				${prelude}

				for (const [k, v] of [
					${entries.join(",\n					")}
				]) {
					h.set(k, v);
				}
			}
		`;
        let csp_attr = "";
        if (this.global.csp.nonce) csp_attr = ` nonce="${this.global.csp.nonce}"`;
        else if (this.global.csp.hash) {
          const hash2 = await sha256(body);
          this.global.csp.script_hashes.push(`sha256-${hash2}`);
        }
        return `
		<script${csp_attr}>${body}<\/script>`;
      }
    };
    SSRState = class {
      static {
        __name(this, "SSRState");
      }
      /** @readonly @type {Csp & { script_hashes: Sha256Source[] }} */
      csp;
      /** @readonly @type {'sync' | 'async'} */
      mode;
      /** @readonly @type {() => string} */
      uid;
      /** @readonly @type {Set<{ hash: string; code: string }>} */
      css = /* @__PURE__ */ new Set();
      /** @type {Set<Promise<unknown>>} */
      #pending = /* @__PURE__ */ new Set();
      /** @type {AbortController | null} */
      #controller = null;
      #aborted = false;
      /**
      * `transformError` passed to `render`. Called when an error boundary catches an error.
      * Throws by default if unset in `render`.
      * @type {(error: unknown) => unknown}
      */
      transformError;
      /** @type {{ path: number[], value: string }} */
      #title = {
        path: [],
        value: ""
      };
      /**
      * @param {'sync' | 'async'} mode
      * @param {string} id_prefix
      * @param {Csp} csp
      * @param {((error: unknown) => unknown) | undefined} [transformError]
      */
      constructor(mode, id_prefix = "", csp = { hash: false }, transformError) {
        this.mode = mode;
        this.csp = {
          ...csp,
          script_hashes: []
        };
        this.transformError = transformError ?? ((error2) => {
          throw error2;
        });
        let uid = 1;
        this.uid = () => `${id_prefix}s${uid++}`;
      }
      /**
      * @template T
      * @param {Promise<T>} promise
      * @returns {Promise<T>}
      */
      track(promise) {
        this.#pending.add(promise);
        promise.then(() => this.#pending.delete(promise), () => this.#pending.delete(promise));
        return promise;
      }
      async settle() {
        while (this.#pending.size > 0) await Promise.allSettled([...this.#pending]);
      }
      abort() {
        if (this.#aborted) return;
        this.#aborted = true;
        this.#controller?.abort(STALE_REACTION);
      }
      get_abort_signal() {
        const controller = this.#controller ??= new AbortController();
        if (this.#aborted) controller.abort(STALE_REACTION);
        return controller.signal;
      }
      get_title() {
        return this.#title.value;
      }
      /**
      * Performs a depth-first (lexicographic) comparison using the path. Rejects sets
      * from earlier than or equal to the current value.
      * @param {string} value
      * @param {number[]} path
      */
      set_title(value, path2) {
        const current = this.#title.path;
        let i = 0;
        let l = Math.min(path2.length, current.length);
        while (i < l && path2[i] === current[i]) i += 1;
        if (path2[i] === void 0) return;
        if (current[i] === void 0 || path2[i] > current[i]) {
          this.#title.path = path2;
          this.#title.value = value;
        }
      }
    };
    INVALID_ATTR_NAME_CHAR_REGEX = /[\s'">/=\u{FDD0}-\u{FDEF}\u{FFFE}\u{FFFF}\u{1FFFE}\u{1FFFF}\u{2FFFE}\u{2FFFF}\u{3FFFE}\u{3FFFF}\u{4FFFE}\u{4FFFF}\u{5FFFE}\u{5FFFF}\u{6FFFE}\u{6FFFF}\u{7FFFE}\u{7FFFF}\u{8FFFE}\u{8FFFF}\u{9FFFE}\u{9FFFF}\u{AFFFE}\u{AFFFF}\u{BFFFE}\u{BFFFF}\u{CFFFE}\u{CFFFF}\u{DFFFE}\u{DFFFF}\u{EFFFE}\u{EFFFF}\u{FFFFE}\u{FFFFF}\u{10FFFE}\u{10FFFF}]/u;
    __name(render, "render");
    __name(head, "head");
    __name(attributes, "attributes");
    __name(stringify3, "stringify");
    __name(attr_class, "attr_class");
    __name(attr_style, "attr_style");
    __name(ensure_array_like, "ensure_array_like");
    __name(once2, "once");
    __name(derived, "derived");
  }
});

// node_modules/cookie/dist/index.js
function parseCookie(str, options2) {
  const obj = new NullObject();
  const len = str.length;
  if (len < 2)
    return obj;
  const dec = options2?.decode || decode;
  let index4 = 0;
  do {
    const eqIdx = eqIndex(str, index4, len);
    if (eqIdx === len)
      break;
    const endIdx = endIndex(str, index4, len);
    if (eqIdx > endIdx) {
      index4 = str.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = valueSlice(str, index4, eqIdx);
    if (obj[key] === void 0) {
      obj[key] = dec(valueSlice(str, eqIdx + 1, endIdx));
    }
    index4 = endIdx + 1;
  } while (index4 < len);
  return obj;
}
function stringifySetCookie(cookie, options2) {
  const enc = options2?.encode || defaultEncode;
  if (!cookieNameRegExp.test(cookie.name)) {
    throw new TypeError(`argument name is invalid: ${cookie.name}`);
  }
  const value = cookie.value == null ? "" : enc(cookie.value);
  if (!cookieValueRegExp.test(value)) {
    throw new TypeError(`argument val is invalid: ${cookie.value}`);
  }
  let str = cookie.name + "=" + value;
  if (cookie.maxAge !== void 0) {
    if (!Number.isInteger(cookie.maxAge)) {
      throw new TypeError(`option maxAge is invalid: ${cookie.maxAge}`);
    }
    str += "; Max-Age=" + cookie.maxAge;
  }
  if (cookie.domain) {
    if (!domainValueRegExp.test(cookie.domain)) {
      throw new TypeError(`option domain is invalid: ${cookie.domain}`);
    }
    str += "; Domain=" + cookie.domain;
  }
  if (cookie.path) {
    if (!pathValueRegExp.test(cookie.path)) {
      throw new TypeError(`option path is invalid: ${cookie.path}`);
    }
    str += "; Path=" + cookie.path;
  }
  if (cookie.expires) {
    if (!Number.isFinite(cookie.expires.valueOf())) {
      throw new TypeError(`option expires is invalid: ${cookie.expires}`);
    }
    str += "; Expires=" + cookie.expires.toUTCString();
  }
  if (cookie.httpOnly) {
    str += "; HttpOnly";
  }
  if (cookie.secure) {
    str += "; Secure";
  }
  if (cookie.partitioned) {
    str += "; Partitioned";
  }
  if (cookie.priority) {
    const priority = typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0;
    switch (priority) {
      case "low":
        str += "; Priority=Low";
        break;
      case "medium":
        str += "; Priority=Medium";
        break;
      case "high":
        str += "; Priority=High";
        break;
      default:
        throw new TypeError(`option priority is invalid: ${cookie.priority}`);
    }
  }
  if (cookie.sameSite) {
    const sameSite = typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite;
    switch (sameSite) {
      case true:
      case "strict":
        str += "; SameSite=Strict";
        break;
      case "lax":
        str += "; SameSite=Lax";
        break;
      case "none":
        str += "; SameSite=None";
        break;
      default:
        throw new TypeError(`option sameSite is invalid: ${cookie.sameSite}`);
    }
  }
  return str;
}
function parseSetCookie(str, options2) {
  const dec = options2?.decode || decode;
  const len = str.length;
  const endIdx = endIndex(str, 0, len);
  let eqIdx = eqIndex(str, 0, len);
  const setCookie = eqIdx < endIdx ? {
    name: valueSlice(str, 0, eqIdx),
    value: dec(valueSlice(str, eqIdx + 1, endIdx))
  } : { name: "", value: dec(valueSlice(str, 0, endIdx)) };
  let index4 = endIdx + 1;
  while (index4 < len) {
    const endIdx2 = endIndex(str, index4, len);
    if (eqIdx < index4)
      eqIdx = eqIndex(str, index4, len);
    const attr2 = eqIdx < endIdx2 ? valueSlice(str, index4, eqIdx) : valueSlice(str, index4, endIdx2);
    const val = eqIdx < endIdx2 ? valueSlice(str, eqIdx + 1, endIdx2) : void 0;
    switch (attr2.toLowerCase()) {
      case "httponly":
        setCookie.httpOnly = true;
        break;
      case "secure":
        setCookie.secure = true;
        break;
      case "partitioned":
        setCookie.partitioned = true;
        break;
      case "domain":
        setCookie.domain = val;
        break;
      case "path":
        setCookie.path = val;
        break;
      case "max-age":
        if (val && maxAgeRegExp.test(val))
          setCookie.maxAge = Number(val);
        break;
      case "expires":
        if (!val)
          break;
        const date = new Date(val);
        if (Number.isFinite(date.valueOf()))
          setCookie.expires = date;
        break;
      case "priority":
        if (!val)
          break;
        const priority = val.toLowerCase();
        if (priority === "low" || priority === "medium" || priority === "high") {
          setCookie.priority = priority;
        }
        break;
      case "samesite":
        if (!val)
          break;
        const sameSite = val.toLowerCase();
        if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") {
          setCookie.sameSite = sameSite;
        }
        break;
    }
    index4 = endIdx2 + 1;
  }
  return setCookie;
}
function endIndex(str, min, len) {
  const index4 = str.indexOf(";", min);
  return index4 === -1 ? len : index4;
}
function eqIndex(str, min, len) {
  const index4 = str.indexOf("=", min);
  return index4 === -1 ? len : index4;
}
function valueSlice(str, min, max) {
  if (min === max)
    return "";
  let start = min;
  let end = max;
  do {
    const code = str.charCodeAt(start);
    if (code !== 32 && code !== 9)
      break;
  } while (++start < end);
  while (end > start) {
    const code = str.charCodeAt(end - 1);
    if (code !== 32 && code !== 9)
      break;
    end--;
  }
  return str.slice(start, end);
}
function decode(str) {
  if (str.indexOf("%") === -1)
    return str;
  try {
    return decodeURIComponent(str);
  } catch (e) {
    return str;
  }
}
function defaultEncode(str) {
  return cookieOctetRegExp.test(str) ? str : encodeURIComponent(str);
}
var cookieNameRegExp, cookieValueRegExp, domainValueRegExp, pathValueRegExp, maxAgeRegExp, cookieOctetRegExp, NullObject;
var init_dist = __esm({
  "node_modules/cookie/dist/index.js"() {
    cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
    cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
    domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
    pathValueRegExp = /^[\u0020-\u003A\u003D-\u007E]*$/;
    maxAgeRegExp = /^-?\d+$/;
    cookieOctetRegExp = /^[!#$&'()*+\-.\/0-9:<=>?@A-Z[\]\^_`a-z{|}~]*$/;
    NullObject = /* @__PURE__ */ (() => {
      const C = /* @__PURE__ */ __name(function() {
      }, "C");
      C.prototype = /* @__PURE__ */ Object.create(null);
      return C;
    })();
    __name(parseCookie, "parseCookie");
    __name(stringifySetCookie, "stringifySetCookie");
    __name(parseSetCookie, "parseSetCookie");
    __name(endIndex, "endIndex");
    __name(eqIndex, "eqIndex");
    __name(valueSlice, "valueSlice");
    __name(decode, "decode");
    __name(defaultEncode, "defaultEncode");
  }
});

// .svelte-kit/output/server/chunks/instance.js
var instance_exports = {};
__export(instance_exports, {
  init: () => init,
  respond: () => respond,
  set_env: () => set_env
});
async function get_hooks() {
  let handle;
  let handleFetch;
  let handleError;
  let init2;
  let reroute;
  let transport;
  return {
    handle,
    handleFetch,
    handleError,
    init: init2,
    reroute,
    transport
  };
}
async function render_endpoint(event, state, mod) {
  const method = event.request.method;
  let handler = mod[method] || mod.fallback;
  if (method === "HEAD" && !mod.HEAD && mod.GET) handler = mod.GET;
  if (!handler) return method_not_allowed(mod, method);
  const prerender2 = mod.prerender ?? state.prerender_default;
  if (prerender2 && (mod.fallback || BODY_DEPENDENT_METHODS2.some((method2) => mod[method2]))) prerender_endpoint_methods({
    methods: BODY_DEPENDENT_METHODS2.join(", "),
    id: event.route.id
  });
  if (state.prerendering && !state.prerendering.inside_reroute && !prerender2) {
    if (state.depth > 0) prerender_endpoint_not_prerenderable({ id: event.route.id });
    else return new Response(void 0, { status: 204 });
  }
  try {
    const response = await with_request_store({
      event,
      state
    }, () => handler(event));
    if (!(response instanceof Response)) endpoint_invalid_response({ path: event.url.pathname });
    if (state.prerendering && (!state.prerendering.inside_reroute || prerender2)) {
      const cloned = new Response(response.clone().body, {
        status: response.status,
        statusText: response.statusText,
        headers: new Headers(response.headers)
      });
      cloned.headers.set("x-sveltekit-prerender", String(prerender2));
      if (state.prerendering.inside_reroute && prerender2) {
        cloned.headers.set("x-sveltekit-routeid", encodeURI(event.route.id));
        state.prerendering.dependencies.set(event.url.pathname, {
          response: cloned,
          body: null
        });
      } else return cloned;
    }
    return response;
  } catch (e) {
    if (e instanceof Redirect) return new Response(void 0, {
      status: e.status,
      headers: { location: e.location }
    });
    throw e;
  }
}
function is_endpoint_request(event) {
  const { method, headers: headers2 } = event.request;
  if (ENDPOINT_METHODS.includes(method) && !PAGE_METHODS.includes(method)) return true;
  if (method === "POST" && headers2.get("x-sveltekit-action") === "true") return false;
  const accept = event.request.headers.get("accept") ?? "*/*";
  return negotiate(accept, ["*", "text/html"]) !== "text/html";
}
function compact(arr) {
  return arr.filter(
    /** @returns {val is NonNullable<T>} */
    (val) => val != null
  );
}
function route_id_resolution_pathname(route_id) {
  return add_resolution_suffix2(`/${app_dir}${ROUTES_PREFIX}${route_id === "/" ? "" : route_id}`);
}
function is_route_id_resolution_path(pathname) {
  const prefix = `/${app_dir}${ROUTES_PREFIX}`;
  return pathname === prefix || pathname.startsWith(prefix + "/");
}
function extract_route_id(pathname) {
  return pathname.slice(`/_app${ROUTES_PREFIX}`.length) || "/";
}
function build_error_chain(branch, errors, load) {
  const chain = [void 0];
  let last_idx = -1;
  for (let i = 1; i < branch.length; i += 1) {
    if (!branch[i]) continue;
    let j = i - 1;
    while (j > last_idx + 1 && errors[j] == null) j -= 1;
    last_idx = j;
    const error2 = errors[j];
    chain.push(error2 == null ? void 0 : load(error2)?.catch(() => void 0));
  }
  return Promise.all(chain);
}
function* nearest_error_pages(i, branch, errors) {
  while (i--) {
    const error2 = errors[i];
    if (error2 != null) {
      let j = i;
      while (!branch[j]) j -= 1;
      yield {
        error: error2,
        idx: j + 1
      };
    }
  }
}
function create_async_iterator() {
  let resolved = -1;
  const deferred2 = [];
  return {
    async *iterate(transform = (x) => x) {
      for (let i = 0; i < deferred2.length; i += 1) yield transform(await deferred2[i].promise);
    },
    add: /* @__PURE__ */ __name((promise) => {
      const next = Promise.withResolvers();
      next.promise.catch(noop);
      deferred2.push(next);
      promise.then((value) => {
        deferred2[++resolved].resolve(value);
      }, (error2) => {
        deferred2[++resolved].reject(error2);
      });
    }, "add")
  };
}
function server_data_serializer(event, state) {
  let promise_id = 1;
  let max_nodes = -1;
  const iterator = create_async_iterator();
  const global = "__sveltekit_5xz75i";
  function get_replacer(index4) {
    return /* @__PURE__ */ __name(function replacer(thing) {
      if (typeof thing?.then === "function") {
        const id = promise_id++;
        const promise = thing.then(
          /** @param {any} data */
          (data) => ({ data })
        ).catch(
          /** @param {any} error */
          async (error2) => ({ error: await handle_error_and_jsonify(event, state, error2) })
        ).then(
          /**
          * @param {{data: any; error: any}} result
          */
          async ({ data, error: error2 }) => {
            let str;
            try {
              str = uneval(error2 ? [, error2] : [data], replacer);
            } catch (serialization_error) {
              error2 = await handle_error_and_jsonify(event, state, capture_error(() => load_promise_not_serializable({ id: event.route.id }, { cause: serialization_error })));
              str = uneval([, error2], replacer);
            }
            return {
              index: index4,
              str: `${global}.resolve(${id}, ${str.includes("app.decode") ? `(app) => ${str}` : `() => ${str}`})`
            };
          }
        );
        iterator.add(promise);
        return `${global}.defer(${id})`;
      } else for (const key in encoders) {
        const encoded = encoders[key](thing);
        if (encoded) return `app.decode('${key}', ${uneval(encoded, replacer)})`;
      }
    }, "replacer");
  }
  __name(get_replacer, "get_replacer");
  const strings = [];
  return {
    set_max_nodes(i) {
      max_nodes = i;
    },
    add_node(i, node) {
      try {
        if (!node) {
          strings[i] = "null";
          return;
        }
        const payload2 = {
          type: "data",
          data: node.data,
          uses: serialize_uses(node)
        };
        if (node.slash) payload2.slash = node.slash;
        strings[i] = uneval(payload2, get_replacer(i));
      } catch (error2) {
        error2.path = error2.path.slice(1);
        throw_devalue_error(event, error2);
      }
    },
    get_data(csp) {
      const open = `<script${csp.script_needs_nonce ? ` nonce="${csp.nonce}"` : ""}>`;
      const close = `<\/script>
`;
      return {
        data: `[${compact(max_nodes > -1 ? strings.slice(0, max_nodes) : strings).join(",")}]`,
        chunks: promise_id > 1 ? iterator.iterate(({ index: index4, str }) => {
          if (max_nodes > -1 && index4 >= max_nodes) return "";
          return open + str + close;
        }) : null
      };
    }
  };
}
function server_data_serializer_json(event, state) {
  let promise_id = 1;
  const iterator = create_async_iterator();
  const reducers = {
    ...encoders,
    /** @param {any} thing */
    Promise: /* @__PURE__ */ __name((thing) => {
      if (typeof thing?.then !== "function") return;
      const id = promise_id++;
      let key = "data";
      const promise = thing.catch(
        /** @param {any} error */
        async (error2) => {
          key = "error";
          return handle_error_and_jsonify(event, state, error2);
        }
      ).then(
        /** @param {any} value */
        async (value) => {
          let str;
          try {
            str = stringify(value, reducers);
          } catch (serialization_error) {
            const error2 = await handle_error_and_jsonify(event, state, capture_error(() => load_promise_not_serializable({ id: event.route.id }, { cause: serialization_error })));
            key = "error";
            str = stringify(error2, reducers);
          }
          return `{"type":"chunk","id":${id},"${key}":${str}}
`;
        }
      );
      iterator.add(promise);
      return id;
    }, "Promise")
  };
  const strings = [];
  return {
    add_node(i, node) {
      try {
        if (!node) {
          strings[i] = "null";
          return;
        }
        if (node.type === "error" || node.type === "skip") {
          strings[i] = JSON.stringify(node);
          return;
        }
        strings[i] = `{"type":"data","data":${stringify(node.data, reducers)},"uses":${JSON.stringify(serialize_uses(node))}${node.slash ? `,"slash":${JSON.stringify(node.slash)}` : ""}}`;
      } catch (error2) {
        error2.path = "data" + error2.path;
        throw_devalue_error(event, error2);
      }
    },
    get_data() {
      return {
        data: `{"type":"data","nodes":[${strings.join(",")}]}
`,
        chunks: promise_id > 1 ? iterator.iterate() : null
      };
    }
  };
}
async function load_server_data({ event, state, node, parent }) {
  if (!node?.server) return null;
  let is_tracking = true;
  const uses = {
    dependencies: /* @__PURE__ */ new Set(),
    params: /* @__PURE__ */ new Set(),
    parent: false,
    route: false,
    url: false,
    search_params: /* @__PURE__ */ new Set()
  };
  const load = node.server.load;
  const slash = node.server.trailingSlash;
  if (!load) return {
    type: "data",
    data: null,
    uses,
    slash
  };
  const url2 = make_trackable(event.url, () => {
    if (is_tracking) uses.url = true;
  }, (param) => {
    if (is_tracking) uses.search_params.add(param);
  });
  if (state.prerendering || state.prerender_default === true) disable_search(url2);
  return {
    type: "data",
    data: await record_span({
      name: "sveltekit.load",
      attributes: {
        "sveltekit.load.node_id": node.server_id || "unknown",
        "sveltekit.load.node_type": get_node_type(node.server_id),
        "sveltekit.load.environment": "server",
        "http.route": event.route.id || "unknown"
      },
      fn: /* @__PURE__ */ __name(async (current) => {
        const traced_event = merge_tracing(event, current);
        return await with_request_store({
          event: traced_event,
          state
        }, () => load.call(null, {
          ...traced_event,
          fetch: /* @__PURE__ */ __name((info, init2) => {
            new URL(info instanceof Request ? info.url : info, event.url);
            return event.fetch(info, init2);
          }, "fetch"),
          /** @param {string[]} deps */
          depends: /* @__PURE__ */ __name((...deps) => {
            for (const dep of deps) {
              const { href } = new URL(dep, event.url);
              uses.dependencies.add(href);
            }
          }, "depends"),
          params: new Proxy(event.params, { get: /* @__PURE__ */ __name((target, key) => {
            if (is_tracking) uses.params.add(key);
            return target[key];
          }, "get") }),
          parent: /* @__PURE__ */ __name(async () => {
            if (is_tracking) uses.parent = true;
            return parent();
          }, "parent"),
          route: new Proxy(event.route, { get: /* @__PURE__ */ __name((target, key) => {
            if (is_tracking) uses.route = true;
            return target[key];
          }, "get") }),
          url: url2,
          untrack(fn) {
            is_tracking = false;
            try {
              return fn();
            } finally {
              is_tracking = true;
            }
          }
        }));
      }, "fn")
    }) ?? null,
    uses,
    slash
  };
}
async function load_data({ event, state, fetched, node, parent, server_data_promise, resolve_opts, csr }) {
  const server_data_node = await server_data_promise;
  const load = node?.universal?.load;
  if (!load) return server_data_node?.data ?? null;
  return await record_span({
    name: "sveltekit.load",
    attributes: {
      "sveltekit.load.node_id": node.universal_id || "unknown",
      "sveltekit.load.node_type": get_node_type(node.universal_id),
      "sveltekit.load.environment": "server",
      "http.route": event.route.id || "unknown"
    },
    fn: /* @__PURE__ */ __name(async (current) => {
      const traced_event = merge_tracing(event, current);
      return await with_request_store({
        event: traced_event,
        state
      }, () => load.call(null, {
        url: event.url,
        params: event.params,
        data: server_data_node?.data ?? null,
        route: event.route,
        fetch: create_universal_fetch(event, state.prerendering, fetched, csr, resolve_opts),
        setHeaders: event.setHeaders,
        depends: noop,
        parent,
        untrack: /* @__PURE__ */ __name((fn) => fn(), "untrack"),
        tracing: traced_event.tracing
      }));
    }, "fn")
  }) ?? null;
}
function create_universal_fetch(event, prerendering2, fetched, csr, resolve_opts) {
  const universal_fetch = /* @__PURE__ */ __name(async (input, init2) => {
    const cloned_body = input instanceof Request && input.body ? input.clone().body : null;
    const cloned_headers = input instanceof Request && [...input.headers].length ? new Headers(input.headers) : init2?.headers;
    let response = await event.fetch(input, init2);
    const url2 = new URL(input instanceof Request ? input.url : input, event.url);
    const same_origin = url2.origin === event.url.origin;
    let dependency;
    if (same_origin) {
      if (prerendering2) {
        dependency = {
          response,
          body: null
        };
        prerendering2.dependencies.set(url2.pathname, dependency);
      }
    } else if (url2.protocol === "https:" || url2.protocol === "http:") {
      if ((input instanceof Request ? input.mode : init2?.mode ?? "cors") === "no-cors") response = new Response("", {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers
      });
      else {
        const acao = response.headers.get("access-control-allow-origin");
        if (!acao || acao !== event.url.origin && acao !== "*") load_fetch_cors({ reason: acao ? "Incorrect" : "No" });
      }
    }
    let teed_body;
    const proxy = new Proxy(response, { get(response2, key, receiver) {
      async function push_fetched(body, is_b64) {
        const status_number = Number(response2.status);
        if (isNaN(status_number)) throw new Error(`response.status is not a number. value: "${response2.status}" type: ${typeof response2.status}`);
        const request_body = input instanceof Request && cloned_body ? await new Response(cloned_body).text() : init2?.body;
        if (request_body && typeof request_body !== "string" && !ArrayBuffer.isView(request_body)) return;
        fetched.push({
          url: fetch_cache_url(url2, event.url),
          method: event.request.method,
          request_body,
          request_headers: cloned_headers,
          response_body: body,
          response: response2,
          is_b64
        });
      }
      __name(push_fetched, "push_fetched");
      if (key === "body") {
        if (response2.body === null) return null;
        if (teed_body) return teed_body;
        const [a, b] = response2.body.tee();
        (async () => {
          const result = new Uint8Array(await new Response(a).arrayBuffer());
          if (dependency) dependency.body = new Uint8Array(result);
          push_fetched(base64_encode(result), true);
        })().catch(noop);
        return teed_body = b;
      }
      if (key === "arrayBuffer") return async () => {
        const buffer2 = await response2.arrayBuffer();
        const bytes = new Uint8Array(buffer2);
        if (dependency) dependency.body = bytes;
        if (buffer2 instanceof ArrayBuffer) await push_fetched(base64_encode(bytes), true);
        return buffer2;
      };
      async function text2() {
        const body = await response2.text();
        if (body === "" && NULL_BODY_STATUS.includes(response2.status)) {
          await push_fetched(void 0, false);
          return;
        }
        if (!body || typeof body === "string") await push_fetched(body, false);
        if (dependency) dependency.body = body;
        return body;
      }
      __name(text2, "text");
      if (key === "text") return text2;
      if (key === "json") return async () => {
        const body = await text2();
        return body ? JSON.parse(body) : void 0;
      };
      const value = Reflect.get(response2, key, response2);
      if (value instanceof Function) return Object.defineProperties(
        /**
        * @this {any}
        */
        function() {
          return Reflect.apply(value, this === receiver ? response2 : this, arguments);
        },
        {
          name: { value: value.name },
          length: { value: value.length }
        }
      );
      return value;
    } });
    if (csr) {
      const get = response.headers.get;
      response.headers.get = (key) => {
        const lower = key.toLowerCase();
        const value = get.call(response.headers, lower);
        if (value && !lower.startsWith("x-sveltekit-")) {
          if (!resolve_opts.filterSerializedResponseHeaders(lower, value)) load_response_header_not_serialized({
            name: lower,
            id: event.route.id
          });
        }
        return value;
      };
      const get_set_cookie = response.headers.getSetCookie;
      response.headers.getSetCookie = () => {
        const values = get_set_cookie.call(response.headers);
        for (const value of values) if (!resolve_opts.filterSerializedResponseHeaders("set-cookie", value)) load_response_header_not_serialized({
          name: "set-cookie",
          id: event.route.id
        });
        return values;
      };
    }
    return proxy;
  }, "universal_fetch");
  return (input, init2) => {
    const response = universal_fetch(input, init2);
    response.catch(noop);
    return response;
  };
}
function hash(...values) {
  let hash2 = 5381;
  for (const value of values) if (typeof value === "string") {
    let i = value.length;
    while (i) hash2 = hash2 * 33 ^ value.charCodeAt(--i);
  } else if (ArrayBuffer.isView(value)) {
    const buffer2 = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
    let i = buffer2.length;
    while (i) hash2 = hash2 * 33 ^ buffer2[--i];
  } else throw new TypeError("value must be a string or TypedArray");
  return (hash2 >>> 0).toString(36);
}
function hash_request(headers2, body) {
  const values = [];
  if (headers2) values.push([...new Headers(headers2)].join(","));
  if (body) values.push(body);
  return hash(...values);
}
function escape_html2(str, is_attr) {
  const dict = is_attr ? escape_html_attr_dict : escape_html_dict;
  return str.replace(is_attr ? escape_html_attr_regex : escape_html_regex, (match) => dict[match] ?? `&#${match.charCodeAt(0)};`);
}
function serialize_data(fetched, filter, prerendering2 = false) {
  const headers2 = {};
  let cache_control = null;
  let age = null;
  let varyAny = false;
  for (const [key, value] of fetched.response.headers) {
    if (filter(key, value)) headers2[key] = value;
    if (key === "cache-control") cache_control = value;
    else if (key === "age") age = value;
    else if (key === "vary" && value.trim() === "*") varyAny = true;
  }
  const payload2 = {
    status: fetched.response.status,
    statusText: fetched.response.statusText,
    headers: headers2,
    body: fetched.response_body
  };
  const safe_payload = JSON.stringify(payload2).replace(pattern, (match) => replacements2[match]);
  const attrs = [
    'type="application/json"',
    "data-sveltekit-fetched",
    `data-url="${escape_html2(fetched.url, true)}"`
  ];
  if (fetched.is_b64) attrs.push("data-b64");
  if (fetched.request_headers || fetched.request_body) attrs.push(`data-hash="${hash_request(fetched.request_headers, fetched.request_body)}"`);
  if (!prerendering2 && fetched.method === "GET" && cache_control && !varyAny) {
    const match = /s-maxage=(\d+)/g.exec(cache_control) ?? /max-age=(\d+)/g.exec(cache_control);
    if (match) {
      const ttl = +match[1] - +(age ?? "0");
      attrs.push(`data-ttl="${ttl}"`);
    }
  }
  return `<script ${attrs.join(" ")}>${safe_payload}<\/script>`;
}
function generate_nonce() {
  crypto.getRandomValues(array);
  return base64_encode(array);
}
async function sha2562(content) {
  const digest = await crypto.subtle.digest("SHA-256", text_encoder2.encode(content));
  return base64_encode(new Uint8Array(digest));
}
function generate_route_object(route, url2, client) {
  const { errors, layouts, leaf } = route;
  const paths = resolve_paths(url2.pathname);
  const nodes = [
    ...errors,
    ...layouts.map((l) => l?.[1]),
    leaf[1]
  ].filter((n) => typeof n === "number").map((n) => `'${n}': () => ${create_client_import(client.nodes?.[n], paths)}`).join(",\n		");
  return [
    `{
	id: ${s(route.id)}`,
    `errors: ${s(route.errors)}`,
    `layouts: ${s(route.layouts)}`,
    `leaf: ${s(route.leaf)}`,
    `nodes: {
		${nodes}
	}
}`
  ].join(",\n	");
}
function resolve_paths(pathname) {
  const relative_base = pathname.slice(0).split("/").slice(2).map(() => "..").join("/") || ".";
  return {
    base: relative_base,
    assets: !assets || assets[0] === "/" && assets !== "/_svelte_kit_assets" ? relative_base : assets
  };
}
function client_path(path2, { base, assets: assets3 }) {
  return path2[0] === "/" ? base + path2 : `${assets3}/${path2}`;
}
function create_client_import(import_path, paths) {
  return import_path ? `import('${client_path(import_path, paths)}')` : "Promise.resolve({})";
}
async function resolve_route(resolved_path, url2) {
  if (!manifest.client?.routes) return text("Server-side route resolution disabled", { status: 400 });
  try {
    const matchers = await manifest.matchers();
    const result = find_route(resolved_path, manifest.client.routes, matchers);
    return create_server_routing_response(result?.route ?? null, result?.params ?? {}, url2, manifest.client).response;
  } catch {
    return text("Error resolving route", { status: 500 });
  }
}
function resolve_route_by_id(route_id, url2) {
  if (!manifest.client?.routes) return text("Server-side route resolution disabled", { status: 400 });
  try {
    const route = manifest.client.routes.find((r2) => r2.id === route_id);
    if (route) return create_server_routing_response(route, null, url2, manifest.client).response;
    if (manifest.routes.some((r2) => r2.id === route_id && !r2.page)) return text("export const endpoint_only = true;", { headers: js_headers() });
    return create_server_routing_response(null, null, url2, manifest.client).response;
  } catch {
    return text("Error resolving route", { status: 500 });
  }
}
function js_headers() {
  return new Headers({ "content-type": "application/javascript; charset=utf-8" });
}
function create_server_routing_response(route, params, url2, client) {
  const headers2 = js_headers();
  let body = "";
  if (route) {
    const csr_route = generate_route_object(route, url2, client);
    body = `${create_css_import(route, url2, client)}export const route = ${csr_route};`;
    if (params !== null) body += `
export const params = ${uneval(params)}`;
  }
  return {
    response: text(body, { headers: headers2 }),
    body
  };
}
function create_css_import(route, url2, client) {
  const { errors, layouts, leaf } = route;
  const paths = resolve_paths(url2.pathname);
  let css = "";
  for (const node of [
    ...errors,
    ...layouts.map((l) => l?.[1]),
    leaf[1]
  ]) {
    if (typeof node !== "number") continue;
    const node_css = client.css?.[node];
    for (const css_path of node_css ?? []) css += `'${client_path(css_path, paths)}',`;
  }
  if (!css) return "";
  return `${create_client_import(client.start, paths)}.then(x => x.load_css([${css}]));
`;
}
function Root($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const { page: page2, components, onerror, tree, form, error: error2 } = $$props;
    let mounted = false;
    let navigated = false;
    let title = "";
    afterNavigate(() => {
      if (mounted) {
        navigated = true;
        title = document.title || "untitled page";
      } else mounted = true;
    });
    function node($$renderer3, n, depth) {
      const Component = derived(() => n.component);
      const Error2 = derived(() => n.error);
      const data = derived(() => n.data);
      function failed($$renderer4, error3) {
        if (Error2()) {
          $$renderer4.push("<!--[-->");
          Error2()($$renderer4, { error: error3 });
          $$renderer4.push("<!--]-->");
        } else {
          $$renderer4.push("<!--[!-->");
          $$renderer4.push("<!--]-->");
        }
      }
      __name(failed, "failed");
      $$renderer3.boundary({ failed: Error2() ? failed : void 0 }, ($$renderer4) => {
        $$renderer4.push(`<!--[-->`);
        if (n.child) {
          $$renderer4.push("<!--[0-->");
          if (Component()) {
            $$renderer4.push("<!--[-->");
            Component()($$renderer4, {
              data: data(),
              form,
              params: page2.params,
              children: /* @__PURE__ */ __name(($$renderer5) => {
                node($$renderer5, n.child, depth + 1);
              }, "children"),
              $$slots: { default: true }
            });
            $$renderer4.push("<!--]-->");
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push("<!--]-->");
          }
        } else {
          $$renderer4.push("<!--[-1-->");
          if (Component()) {
            $$renderer4.push("<!--[-->");
            Component()($$renderer4, {
              data: data(),
              form,
              params: page2.params,
              error: error2
            });
            $$renderer4.push("<!--]-->");
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push("<!--]-->");
          }
        }
        $$renderer4.push(`<!--]-->`);
        $$renderer4.push(`<!--]-->`);
      });
    }
    __name(node, "node");
    node($$renderer2, tree, 0);
    $$renderer2.push(`<!----> `);
    if (mounted) {
      $$renderer2.push(`<!--[0--><div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style="position: absolute; left: 0; top: 0; clip: rect(0 0 0 0); clip-path: inset(50%); overflow: hidden; white-space: nowrap; width: 1px; height: 1px">`);
      if (navigated) $$renderer2.push(`<!--[0-->${escape_html(title)}`);
      else $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--]--></div>`);
    } else $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]-->`);
  });
}
async function render_response({ branch, fetched, page_config, status, error: error2 = null, event, state, resolve_opts, action_result, data_serializer, error_components }) {
  if (state.prerendering || state.prerender_default === true) {
    if (options.csp.mode === "nonce") prerender_nonce();
    if (options.app_template_contains_nonce) prerender_template_nonce({ tag: "%sveltekit.nonce%" });
  }
  const client = manifest.client;
  const modulepreloads = new Set(client?.imports);
  const stylesheets4 = new Set(client?.stylesheets);
  const fonts4 = new Map(client?.fonts.map((font) => [font.file, font]));
  const inline_styles = /* @__PURE__ */ new Map();
  let rendered;
  const form_value = action_result?.type === "success" || action_result?.type === "failure" ? action_result.data ?? null : null;
  let base = "";
  let assets$1 = assets;
  let base_expression = s("");
  const csp = new Csp(options.csp, { prerender: !!(state.prerendering || state.prerender_default === true) });
  if (!state.prerendering?.fallback) {
    const pathname = event.isDataRequest ? add_data_suffix2(event.url.pathname) : event.url.pathname;
    ({ base, assets: assets$1 } = resolve_paths(pathname));
    base_expression = `new URL(${s(base)}, location).pathname.slice(0, -1)`;
  }
  if (page_config.ssr) {
    const props = new Props({
      page: {
        error: error2,
        params: event.params,
        route: event.route,
        status,
        url: event.url,
        data: {},
        form: form_value,
        shallow: null,
        state: {}
      },
      tree: new RenderNode(await branch[0].node.component?.(), void 0),
      form: form_value,
      error: error2 ?? void 0
    });
    let current_node = props.tree;
    let data2 = props.page.data;
    for (let i = 0; i < branch.length; i += 1) {
      const node = branch[i];
      data2 = {
        ...data2,
        ...node.data
      };
      current_node.data = data2;
      if (i < branch.length - 1) current_node = current_node.child = new RenderNode(await branch[i + 1].node.component?.(), error_components?.[i + 1]);
    }
    props.page.data = data2;
    const render_state = {
      ...state,
      is_in_render: true
    };
    const render_opts = {
      context: /* @__PURE__ */ new Map([["__request__", { page: props.page }]]),
      csp: csp.script_needs_nonce ? { nonce: csp.nonce } : { hash: csp.script_needs_hash },
      transformError: error_components ? (e) => {
        if (isRedirect(e)) throw e;
        const handled = handle_error_and_jsonify(event, render_state, e);
        if (handled instanceof Promise) return handled.then((e2) => {
          error2 = e2;
          props.page.error = error2;
          props.page.status = status = error2.status;
          return error2;
        });
        error2 = handled;
        props.page.error = error2;
        props.page.status = status = error2.status;
        return error2;
      } : void 0
    };
    globalThis.fetch;
    try {
      rendered = await with_request_store({
        event,
        state: render_state
      }, async () => {
        return render(Root, {
          ...render_opts,
          props
        });
      });
      if (rendered.hashes) csp.add_script_hashes(rendered.hashes.script);
    } finally {
    }
  } else rendered = {
    head: "",
    body: "",
    hashes: { script: [] }
  };
  for (const { node } of branch) {
    for (const url2 of node.imports) modulepreloads.add(url2);
    for (const url2 of node.stylesheets) stylesheets4.add(url2);
    for (const font of node.fonts) fonts4.set(font.file, font);
    if (node.inline_styles && !client?.inline) Object.entries(await node.inline_styles()).forEach(([filename, css]) => {
      if (typeof css === "string") {
        inline_styles.set(filename, css);
        return;
      }
      inline_styles.set(filename, css(`${assets$1}/${app_dir}/immutable/assets`, assets$1));
    });
  }
  const head2 = new Head(rendered.head);
  let body = rendered.body;
  const prefixed = /* @__PURE__ */ __name((path2) => client_path(path2, {
    base,
    assets: assets$1
  }), "prefixed");
  const style = client?.inline ? client.inline?.style : Array.from(inline_styles.values()).join("\n");
  if (style) {
    const attributes2 = [];
    if (csp.style_needs_nonce) attributes2.push(`nonce="${csp.nonce}"`);
    await csp.add_style(style);
    head2.add_style(style, attributes2);
  }
  const add_preload = /* @__PURE__ */ __name((path2, attributes2) => {
    head2.add_link_tag(path2, attributes2);
  }, "add_preload");
  for (const dep of stylesheets4) {
    const path2 = prefixed(dep);
    const attributes2 = ['rel="stylesheet"'];
    if (inline_styles.has(dep)) attributes2.push("disabled", 'media="(max-width: 0)"');
    head2.add_stylesheet(path2, attributes2);
  }
  for (const { file, filename } of fonts4.values()) {
    const path2 = prefixed(file);
    if (resolve_opts.preload({
      type: "font",
      path: path2,
      filename
    })) add_preload(path2, [
      'rel="preload"',
      'as="font"',
      `type="font/${file.slice(file.lastIndexOf(".") + 1)}"`,
      "crossorigin"
    ]);
  }
  const global = "__sveltekit_5xz75i";
  const { data, chunks } = data_serializer.get_data(csp);
  if (page_config.ssr && page_config.csr) body += `
			${fetched.map((item) => serialize_data(item, resolve_opts.filterSerializedResponseHeaders, !!(state.prerendering || state.prerender_default === true))).join("\n			")}`;
  if (page_config.csr && client) {
    const route = client.routes?.find((r2) => r2.id === event.route.id) ?? null;
    const load_env_eagerly = client.uses_env_dynamic_public && (state.prerendering || state.prerender_default === true);
    if (load_env_eagerly) modulepreloads.add(`${app_dir}/env.js`);
    if (!client.inline) for (const dep of modulepreloads) {
      const path2 = prefixed(dep);
      if (resolve_opts.preload({
        type: "js",
        path: path2
      })) add_preload(path2, ['rel="modulepreload"']);
    }
    if (client.routes && state.prerendering && !state.prerendering.fallback) {
      const pathname = add_resolution_suffix2(event.url.pathname);
      state.prerendering.dependencies.set(pathname, create_server_routing_response(route, event.params, new URL(pathname, event.url), client));
      if (route && !state.prerendering.resolved_route_ids.has(route.id)) {
        state.prerendering.resolved_route_ids.add(route.id);
        const id_pathname = "" + route_id_resolution_pathname(route.id);
        state.prerendering.dependencies.set(id_pathname, create_server_routing_response(route, null, new URL(id_pathname, event.url), client));
      }
    }
    const blocks = [];
    const properties = [`base: ${base_expression}`, `version: ${s("1796233655943")}`];
    if (assets) properties.push(`assets: ${s(assets)}`);
    if (client.uses_env_dynamic_public) properties.push(`env: ${load_env_eagerly ? "null" : uneval(rendered_env)}`);
    if (chunks) {
      blocks.push("const deferred = new Map();");
      properties.push(`defer: (id) => new Promise((fulfil, reject) => {
							deferred.set(id, { fulfil, reject });
						})`);
      let app_declaration = "";
      if (has_custom_transporters) {
        if (client.inline) app_declaration = `const app = ${global}.app.app;`;
        else if (client.app) app_declaration = `const kit = await import(${s(prefixed(client.start))});
							kit.init(${global});
							const app = await import(${s(prefixed(client.app))});`;
        else app_declaration = `const { app } = await import(${s(prefixed(client.start))});`;
      }
      const prelude = app_declaration ? `${app_declaration}
							const [data, error] = fn(app);` : `const [data, error] = fn();`;
      properties.push(`resolve: async (id, fn) => {
							${prelude}

							const try_to_resolve = () => {
								if (!deferred.has(id)) {
									setTimeout(try_to_resolve, 0);
									return;
								}
								const { fulfil, reject } = deferred.get(id);
								deferred.delete(id);
								if (error) reject(error);
								else fulfil(data);
							}
							try_to_resolve();
						}`);
    }
    blocks.push(`${global} = {
						${properties.join(",\n						")}
					};`);
    const args = ["element"];
    blocks.push("const element = document.currentScript.parentElement;");
    if (page_config.ssr) {
      const serialized = {
        form: "null",
        error: "null"
      };
      if (form_value) serialized.form = uneval_action_response(form_value, event.route.id);
      if (error2) serialized.error = uneval(error2);
      const hydrate = [
        `node_ids: [${branch.map(({ node }) => node.index).join(", ")}]`,
        `data: ${data}`,
        `form: ${serialized.form}`,
        `error: ${serialized.error}`
      ];
      if (status !== 200 && !error2) hydrate.push(`status: ${status}`);
      if (client.routes) {
        if (route) {
          const stringified = generate_route_object(route, event.url, client).replaceAll("\n", "\n							");
          hydrate.push(`params: ${uneval(event.params)}`, `server_route: ${stringified}`);
        }
      }
      const indent = "	".repeat(load_env_eagerly ? 7 : 6);
      args.push(`{
${indent}	${hydrate.join(`,
${indent}	`)}
${indent}}`);
    }
    const remote_data = await collect_remote_data({}, event, state);
    const serialized_data = Object.keys(remote_data).length > 0 ? `${global}.data = ${uneval2(remote_data)};

						` : "";
    const boot = client.inline ? `${client.inline.script}

					${serialized_data}${global}.app.start(${args.join(", ")});` : client.app ? `import(${s(prefixed(client.start))}).then(async (kit) => {
						kit.init(${global});
						const app = await import(${s(prefixed(client.app))});
						${serialized_data}kit.start(app, ${args.join(", ")});
					});` : `import(${s(prefixed(client.start))}).then((app) => {
						${serialized_data}app.start(${args.join(", ")})
					});`;
    if (load_env_eagerly) blocks.push(`import(${s(`${base}/${app_dir}/env.js`)}).then(({ env }) => {
						${global}.env = env;

						${boot.replace(/\n/g, "\n	")}
					});`);
    else blocks.push(boot);
    const init_app = `
				{
					${blocks.join("\n\n					")}
				}
			`;
    await csp.add_script(init_app);
    body += `
			<script${csp.script_needs_nonce ? ` nonce="${csp.nonce}"` : ""}>${init_app}<\/script>
		`;
  }
  const headers2 = new Headers({
    "x-sveltekit-page": "true",
    "content-type": "text/html"
  });
  if (state.prerendering || state.prerender_default === true) {
    const csp_headers = csp.csp_provider.get_meta();
    if (csp_headers) head2.add_http_equiv(csp_headers);
    if (state.prerendering?.cache) head2.add_http_equiv(`<meta http-equiv="cache-control" content="${escape_html2(state.prerendering.cache, true)}">`);
  } else {
    const csp_header = csp.csp_provider.get_header();
    if (csp_header) headers2.set("content-security-policy", csp_header);
    const report_only_header = csp.report_only_provider.get_header();
    if (report_only_header) headers2.set("content-security-policy-report-only", report_only_header);
  }
  const html = options.templates.app({
    head: head2.build(),
    body,
    assets: assets$1,
    nonce: csp.nonce,
    env: explicit_public_env
  });
  const transformed = await resolve_opts.transformPageChunk({
    html,
    done: true
  }) || "";
  if (!chunks) headers2.set("etag", `"${hash(transformed)}"`);
  return chunks ? new Response(stream_text(transformed + "\n", chunks), {
    status,
    headers: headers2
  }) : text(transformed, {
    status,
    headers: headers2
  });
}
function join_or(items) {
  return items.length > 1 ? `${items.slice(0, -1).join(", ")} or ${items.at(-1)}` : items[0];
}
function validator(expected) {
  function validate(module2, file) {
    if (!module2) return;
    for (const key in module2) {
      if (key[0] === "_" || expected.has(key)) continue;
      const locations = valid_locations(key, file?.slice(file.lastIndexOf(".")));
      if (locations.length > 0) invalid_export_location({
        key,
        locations: join_or(locations),
        file: file || void 0
      });
      invalid_export({
        key,
        exports: [...expected.values()].join(", "),
        file: file || void 0
      });
    }
  }
  __name(validate, "validate");
  return validate;
}
function valid_locations(key, ext = ".js") {
  const locations = [];
  if (valid_layout_exports.has(key)) locations.push(`+layout${ext}`);
  if (valid_page_exports.has(key)) locations.push(`+page${ext}`);
  if (valid_layout_server_exports.has(key)) locations.push(`+layout.server${ext}`);
  if (valid_page_server_exports.has(key)) locations.push(`+page.server${ext}`);
  if (valid_server_exports.has(key)) locations.push(`+server${ext}`);
  return locations;
}
async function respond_with_error({ event, state, error: error2, resolve_opts }) {
  if (event.request.headers.get("x-sveltekit-error")) {
    const transformed = await handle_error_and_jsonify(event, state, error2);
    return static_error_page(transformed.status, transformed.message);
  }
  const fetched = [];
  try {
    const branch = [];
    const default_layout = await manifest.nodes[0]();
    const nodes = new PageNodes([default_layout]);
    const ssr = nodes.ssr();
    const csr = nodes.csr();
    const data_serializer = server_data_serializer(event, state);
    const transformed = await handle_error_and_jsonify(event, state, error2);
    if (ssr) {
      state.error = true;
      const server_data_promise = load_server_data({
        event,
        state,
        node: default_layout,
        parent: /* @__PURE__ */ __name(async () => ({}), "parent")
      });
      const server_data = await server_data_promise;
      data_serializer.add_node(0, server_data);
      const data = await load_data({
        event,
        state,
        fetched,
        node: default_layout,
        parent: /* @__PURE__ */ __name(async () => ({}), "parent"),
        resolve_opts,
        server_data_promise,
        csr
      });
      branch.push({
        node: default_layout,
        server_data,
        data
      }, {
        node: await manifest.nodes[1](),
        data: null,
        server_data: null
      });
    }
    return await render_response({
      page_config: {
        ssr,
        csr
      },
      status: transformed.status,
      error: transformed,
      branch,
      error_components: [],
      fetched,
      event,
      state,
      resolve_opts,
      data_serializer
    });
  } catch (e) {
    if (e instanceof Redirect) return redirect_response(e.status, e.location);
    const transformed = await handle_error_and_jsonify(event, state, e);
    return static_error_page(transformed.status, transformed.message);
  }
}
function static_error_page(status, message) {
  let page2 = options.templates.error({
    status,
    message: escape_html2(message)
  });
  return text(page2, {
    headers: { "content-type": "text/html; charset=utf-8" },
    status
  });
}
async function handle_fatal_error(event, state, error2) {
  const body = await handle_error_and_jsonify(event, state, error2);
  const status = body.status;
  const type = negotiate(event.request.headers.get("accept") || "text/html", ["application/json", "text/html"]);
  if (event.isDataRequest || type === "application/json") return Response.json(body, { status });
  return static_error_page(status, body.message);
}
async function render_page(event, state, page2, nodes, resolve_opts) {
  if (state.depth > MAX_DEPTH) return text(`Not found: ${event.url.pathname}`, { status: 404 });
  if (is_action_json_request(event)) {
    const node = await manifest.nodes[page2.leaf]();
    return handle_action_json_request(event, state, node?.server);
  }
  try {
    const leaf_node = nodes.page();
    let status = 200;
    let action_result = void 0;
    if (is_action_request(event)) {
      const remote_id = get_remote_action(event.url);
      if (remote_id) action_result = await handle_remote_form_post(event, state, remote_id);
      else action_result = await handle_action_request(event, state, leaf_node.server);
      if (action_result?.type === "redirect") return redirect_response(action_result.status, action_result.location);
      if (action_result?.type === "error") status = get_status(action_result.error);
      if (action_result?.type === "failure") status = action_result.status;
    }
    const should_prerender = nodes.prerender();
    if (should_prerender) {
      if (leaf_node.server?.actions) prerender_actions();
    } else if (state.prerendering) return new Response(void 0, { status: 204 });
    state.prerender_default = should_prerender;
    const should_prerender_data = nodes.should_prerender_data();
    const data_pathname = add_data_suffix2(event.url.pathname);
    const fetched = [];
    const ssr = nodes.ssr();
    const csr = nodes.csr();
    if (ssr === false && !((state.prerendering || state.prerender_default === true) && should_prerender_data)) return await render_response({
      branch: compact(nodes.data).map((node) => {
        return {
          node,
          data: null,
          server_data: null
        };
      }),
      fetched,
      page_config: {
        ssr: false,
        csr
      },
      status,
      error: null,
      event,
      state,
      resolve_opts,
      data_serializer: server_data_serializer(event, state)
    });
    const branch = [];
    let load_error = null;
    const data_serializer = server_data_serializer(event, state);
    const data_serializer_json = (state.prerendering || state.prerender_default === true) && should_prerender_data ? server_data_serializer_json(event, state) : null;
    const server_promises = nodes.data.map((node, i) => {
      if (load_error) throw load_error;
      return Promise.resolve().then(async () => {
        try {
          if (node === leaf_node && action_result?.type === "error") throw action_result.error;
          const server_data = await load_server_data({
            event,
            state,
            node,
            parent: /* @__PURE__ */ __name(async () => {
              const data = {};
              for (let j = 0; j < i; j += 1) {
                const parent = await server_promises[j];
                if (parent) Object.assign(data, parent.data);
              }
              return data;
            }, "parent")
          });
          if (node) data_serializer.add_node(i, server_data);
          data_serializer_json?.add_node(i, server_data);
          return server_data;
        } catch (e) {
          load_error = e;
          throw load_error;
        }
      });
    });
    const load_promises = nodes.data.map((node, i) => {
      if (load_error) throw load_error;
      return Promise.resolve().then(async () => {
        try {
          return await load_data({
            event,
            state,
            fetched,
            node,
            parent: /* @__PURE__ */ __name(async () => {
              const data = {};
              for (let j = 0; j < i; j += 1) Object.assign(data, await load_promises[j]);
              return data;
            }, "parent"),
            resolve_opts,
            server_data_promise: server_promises[i],
            csr
          });
        } catch (e) {
          load_error = e;
          throw load_error;
        }
      });
    });
    for (const p of server_promises) p.catch(noop);
    for (const p of load_promises) p.catch(noop);
    for (let i = 0; i < nodes.data.length; i += 1) {
      const node = nodes.data[i];
      if (node) try {
        const server_data = await server_promises[i];
        const data = await load_promises[i];
        branch.push({
          node,
          server_data,
          data
        });
      } catch (e) {
        const err = normalize_error(e);
        if (err instanceof Redirect) {
          if (state.prerendering && should_prerender_data) {
            const body = JSON.stringify({
              type: "redirect",
              status: err.status,
              location: err.location
            });
            state.prerendering.dependencies.set(data_pathname, {
              response: text(body),
              body
            });
          }
          return redirect_response(err.status, err.location);
        }
        const error2 = await handle_error_and_jsonify(event, state, err);
        const status2 = error2.status;
        for (const { error: index4, idx } of nearest_error_pages(i, branch, page2.errors)) {
          const node2 = await manifest.nodes[index4]();
          data_serializer.set_max_nodes(idx);
          const layouts = compact(branch.slice(0, idx));
          const nodes2 = new PageNodes(layouts.map((layout) => layout.node));
          const error_branch = layouts.concat({
            node: node2,
            data: null,
            server_data: null
          });
          return await render_response({
            event,
            state,
            resolve_opts,
            page_config: {
              ssr: nodes2.ssr(),
              csr: nodes2.csr()
            },
            status: status2,
            error: error2,
            error_components: await load_error_components(ssr, error_branch, page2),
            branch: error_branch,
            fetched,
            data_serializer
          });
        }
        return static_error_page(status2, error2.message);
      }
      else branch.push(null);
    }
    if (state.prerendering && data_serializer_json) {
      let { data, chunks } = data_serializer_json.get_data();
      if (chunks) for await (const chunk of chunks) data += chunk;
      state.prerendering.dependencies.set(data_pathname, {
        response: text(data),
        body: data
      });
    }
    return await render_response({
      event,
      state,
      resolve_opts,
      page_config: {
        csr,
        ssr
      },
      status,
      error: null,
      branch: compact(branch),
      action_result,
      fetched,
      data_serializer: !ssr ? server_data_serializer(event, state) : data_serializer,
      error_components: await load_error_components(ssr, branch, page2)
    });
  } catch (e) {
    if (e instanceof Redirect) return redirect_response(e.status, e.location);
    return await respond_with_error({
      event,
      state,
      error: e,
      resolve_opts
    });
  }
}
function load_error_components(ssr, branch, page2) {
  if (!ssr) return void 0;
  return build_error_chain(branch, page2.errors, (idx) => manifest.nodes[idx]?.().then((e) => e.component?.()));
}
function get_self_origin(paths_origin, url_origin) {
  return paths_origin || url_origin;
}
function is_csrf_forbidden({ request, request_origin, self_origin, trusted_origins }) {
  return (!request.headers.get("content-type") || is_form_content_type(request)) && mutating_form_methods.has(request.method) && request_origin !== self_origin && (!request_origin || !trusted_origins.includes(request_origin));
}
function is_remote_forbidden({ request, request_origin, self_origin }) {
  return request.method !== "GET" && request_origin !== self_origin;
}
async function render_data(event, state, route, invalidated_data_nodes, trailing_slash) {
  if (!route.page) return with_version_header(new Response(void 0, { status: 404 }));
  try {
    const node_ids = [...route.page.layouts, route.page.leaf];
    const invalidated = invalidated_data_nodes ?? node_ids.map(() => true);
    let aborted = false;
    const url2 = new URL(event.url);
    url2.pathname = normalize_path(url2.pathname, trailing_slash);
    const new_event = {
      ...event,
      url: url2
    };
    const functions = node_ids.map((n, i) => {
      return once(async () => {
        try {
          if (aborted) return { type: "skip" };
          const node = n == void 0 ? n : await manifest.nodes[n]();
          return load_server_data({
            event: new_event,
            state,
            node,
            parent: /* @__PURE__ */ __name(async () => {
              const data2 = {};
              for (let j = 0; j < i; j += 1) {
                const parent = await functions[j]();
                if (parent) Object.assign(data2, parent.data);
              }
              return data2;
            }, "parent")
          });
        } catch (e) {
          aborted = true;
          throw e;
        }
      });
    });
    const promises = functions.map(async (fn, i) => {
      if (!invalidated[i]) return { type: "skip" };
      return fn();
    });
    const data_serializer = server_data_serializer_json(event, state);
    await Promise.all(promises.map(async (p, i) => {
      const node = await p.catch(async (error2) => {
        if (error2 instanceof Redirect) throw error2;
        return {
          type: "error",
          error: await handle_error_and_jsonify(event, state, error2)
        };
      });
      data_serializer.add_node(i, node);
    }));
    const { data, chunks } = data_serializer.get_data();
    if (!chunks) return json_response(data);
    return with_version_header(new Response(stream_text(data, chunks), { headers: {
      "content-type": "text/sveltekit-data",
      "cache-control": "private, no-store"
    } }));
  } catch (e) {
    const error2 = normalize_error(e);
    if (error2 instanceof Redirect) return redirect_json_response(error2);
    else {
      const transformed = await handle_error_and_jsonify(event, state, error2);
      return json_response(transformed, transformed.status);
    }
  }
}
function json_response(json2, status = 200) {
  return with_version_header(text(typeof json2 === "string" ? json2 : JSON.stringify(json2), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "private, no-store"
    }
  }));
}
function redirect_json_response(redirect) {
  return json_response({
    type: "redirect",
    status: redirect.status,
    location: redirect.location
  });
}
function generate_cookie_key(domain, path2, name) {
  return `${domain || ""}${path2}?${encodeURIComponent(name)}`;
}
function get_cookies(request, url2) {
  const header = request.headers.get("cookie") ?? "";
  const initial_cookies = parseCookie(header, { decode: /* @__PURE__ */ __name((value) => value, "decode") });
  let default_cookies;
  function parse_header(opts) {
    return opts?.decode ? parseCookie(header, opts) : default_cookies ??= parseCookie(header);
  }
  __name(parse_header, "parse_header");
  function matches_url(cookie) {
    return domain_matches(url2.hostname, cookie.options.domain) && path_matches(url2.pathname, cookie.options.path);
  }
  __name(matches_url, "matches_url");
  let normalized_url;
  const new_cookies = /* @__PURE__ */ new Map();
  const defaults = {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: !(url2.hostname === "localhost" && url2.protocol === "http:")
  };
  const cookies = {
    get(name, opts) {
      let best_match;
      for (const c of new_cookies.values()) if (c.name === name && matches_url(c) && (!best_match || c.options.path.length > best_match.options.path.length)) best_match = c;
      if (best_match) return best_match.options.maxAge === 0 ? void 0 : best_match.value;
      return parse_header(opts)[name];
    },
    getAll(opts) {
      const cookies2 = { ...parse_header(opts) };
      const lookup = /* @__PURE__ */ new Map();
      for (const c of new_cookies.values()) if (matches_url(c)) {
        const existing = lookup.get(c.name);
        if (!existing || c.options.path.length > existing.options.path.length) lookup.set(c.name, c);
      }
      for (const c of lookup.values()) if (c.options.maxAge === 0) delete cookies2[c.name];
      else cookies2[c.name] = c.value;
      return Object.entries(cookies2).filter(([, value]) => value != null).map(([name, value]) => ({
        name,
        value
      }));
    },
    set(name, value, options2) {
      set_internal(name, value, {
        ...defaults,
        ...options2
      });
    },
    delete(name, options2) {
      cookies.set(name, "", {
        ...options2,
        maxAge: 0
      });
    },
    parse: parseSetCookie,
    serialize(name, value, { encode, ...options2 } = {}) {
      let path2 = options2.path ?? "/";
      if (!options2.domain || options2.domain === url2.hostname) {
        if (!normalized_url) cookies_serialize_before_route();
        path2 = resolve(normalized_url, path2);
      }
      return stringifySetCookie({
        name,
        value,
        ...defaults,
        ...options2,
        path: path2
      }, { encode });
    }
  };
  function get_cookie_header(destination, header2) {
    const combined_cookies = { ...initial_cookies };
    for (const cookie of new_cookies.values()) {
      if (!domain_matches(destination.hostname, cookie.options.domain)) continue;
      if (!path_matches(destination.pathname, cookie.options.path)) continue;
      const encoder = cookie.options.encode || encodeURIComponent;
      combined_cookies[cookie.name] = encoder(cookie.value);
    }
    if (header2) {
      const parsed = parseCookie(header2, { decode: /* @__PURE__ */ __name((value) => value, "decode") });
      for (const name in parsed) combined_cookies[name] = parsed[name];
    }
    return Object.entries(combined_cookies).map(([name, value]) => `${name}=${value}`).join("; ");
  }
  __name(get_cookie_header, "get_cookie_header");
  const internal_queue = [];
  function set_internal(name, value, options2) {
    if (!normalized_url) {
      internal_queue.push(() => set_internal(name, value, options2));
      return;
    }
    let path2 = options2.path ?? "/";
    if (!options2.domain || options2.domain === url2.hostname) path2 = resolve(normalized_url, path2);
    const cookie_key = generate_cookie_key(options2.domain, path2, name);
    const cookie = {
      name,
      value,
      options: {
        ...options2,
        path: path2
      }
    };
    new_cookies.set(cookie_key, cookie);
  }
  __name(set_internal, "set_internal");
  function set_trailing_slash(trailing_slash) {
    normalized_url = normalize_path(url2.pathname, trailing_slash);
    internal_queue.forEach((fn) => fn());
  }
  __name(set_trailing_slash, "set_trailing_slash");
  return {
    cookies,
    new_cookies,
    get_cookie_header,
    set_internal,
    set_trailing_slash
  };
}
function domain_matches(hostname, constraint) {
  if (!constraint) return true;
  const normalized = constraint[0] === "." ? constraint.slice(1) : constraint;
  if (hostname === normalized) return true;
  return hostname.endsWith("." + normalized);
}
function path_matches(path2, constraint) {
  if (!constraint) return true;
  const normalized = constraint.endsWith("/") ? constraint.slice(0, -1) : constraint;
  if (path2 === normalized) return true;
  return path2.startsWith(normalized + "/");
}
function add_cookies_to_headers(headers2, cookies) {
  for (const new_cookie of cookies) {
    const { name, value, options: { encode, ...options2 } } = new_cookie;
    headers2.append("set-cookie", stringifySetCookie({
      name,
      value,
      ...options2
    }, { encode }));
    if (options2.path.endsWith(".html")) {
      const path2 = add_data_suffix2(options2.path);
      headers2.append("set-cookie", stringifySetCookie({
        name,
        value,
        ...options2,
        path: path2
      }, { encode }));
    }
  }
}
function transient_fields() {
  return {
    remote: {
      data: null,
      explicit: null,
      implicit: null,
      forms: null,
      requested: null,
      ignored: null,
      batches: null,
      live_iterators: null
    },
    is_in_remote_function: false,
    is_in_remote_form_or_command: false,
    is_in_remote_query: false,
    is_in_remote_prerender: false,
    is_in_render: false
  };
}
function create_request_state(options2) {
  return {
    getClientAddress: options2.getClientAddress,
    platform: options2.platform,
    read: options2.read,
    before_handle: options2.before_handle,
    emulator: options2.emulator,
    prerendering: options2.prerendering,
    prerender_default: void 0,
    error: false,
    depth: 0,
    rerouted_url: null,
    ...transient_fields()
  };
}
function fork_state_for_subrequest(state) {
  return {
    ...state,
    ...transient_fields(),
    depth: state.depth + 1
  };
}
function create_fetch({ event, state, get_cookie_header, set_internal }) {
  const server_fetch = /* @__PURE__ */ __name(async (info, init2) => {
    const original_request = normalize_fetch_input(info, init2, event.url);
    let mode = (info instanceof Request ? info.mode : init2?.mode) ?? "cors";
    let credentials = (info instanceof Request ? info.credentials : init2?.credentials) ?? "same-origin";
    return hooks.handleFetch({
      event,
      request: original_request,
      fetch: /* @__PURE__ */ __name(async (info2, init3) => {
        const request = normalize_fetch_input(info2, init3, event.url);
        const url2 = new URL(request.url);
        if (!request.headers.has("origin")) request.headers.set("origin", event.url.origin);
        if (info2 !== original_request) {
          mode = (info2 instanceof Request ? info2.mode : init3?.mode) ?? "cors";
          credentials = (info2 instanceof Request ? info2.credentials : init3?.credentials) ?? "same-origin";
        }
        if ((request.method === "GET" || request.method === "HEAD") && (mode === "no-cors" && url2.origin !== event.url.origin || url2.origin === event.url.origin)) request.headers.delete("origin");
        const decoded = decodeURIComponent(url2.pathname);
        if (url2.origin !== event.url.origin || "") {
          if (`.${url2.hostname}`.endsWith(`.${event.url.hostname}`) && credentials !== "omit") {
            const cookie = get_cookie_header(url2, request.headers.get("cookie"));
            if (cookie) request.headers.set("cookie", cookie);
          }
          return fetch(request);
        }
        const filename = (decoded.startsWith(assets) ? decoded.slice(assets.length) : decoded).slice(1);
        const filename_html = `${filename}/index.html`;
        const is_asset = manifest.assets.has(filename) || filename in manifest.server_assets;
        const is_asset_html = manifest.assets.has(filename_html) || filename_html in manifest.server_assets;
        if (is_asset || is_asset_html) {
          const file = is_asset ? filename : filename_html;
          if (state.read) {
            const type = is_asset ? manifest.mime_types[filename.slice(filename.lastIndexOf("."))] : "text/html";
            return new Response(state.read(file), { headers: type ? { "content-type": type } : {} });
          } else if (read_implementation && file in manifest.server_assets) {
            const length = manifest.server_assets[file];
            const type = manifest.mime_types[file.slice(file.lastIndexOf("."))];
            return new Response(read_implementation(file), { headers: {
              "Content-Length": "" + length,
              "Content-Type": type
            } });
          }
          return await fetch(request, { redirect: "manual" });
        }
        if (has_prerendered_path(decoded)) return await fetch(request, { redirect: "manual" });
        if (credentials !== "omit") {
          const cookie = get_cookie_header(url2, request.headers.get("cookie"));
          if (cookie) request.headers.set("cookie", cookie);
          const authorization = event.request.headers.get("authorization");
          if (authorization && !request.headers.has("authorization")) request.headers.set("authorization", authorization);
        }
        if (!request.headers.has("accept")) request.headers.set("accept", "*/*");
        const accept_language = event.request.headers.get("accept-language");
        if (accept_language && !request.headers.has("accept-language")) request.headers.set("accept-language", accept_language);
        const response = await internal_fetch(request, state);
        for (const str of response.headers.getSetCookie()) {
          const { name, value, ...cookie_options } = parseSetCookie(str, { decode: /* @__PURE__ */ __name((v) => v, "decode") });
          set_internal(name, value, {
            path: cookie_options.path ?? (url2.pathname.split("/").slice(0, -1).join("/") || "/"),
            encode: /* @__PURE__ */ __name((value2) => value2, "encode"),
            ...cookie_options
          });
        }
        return response;
      }, "fetch")
    });
  }, "server_fetch");
  return (input, init2) => {
    const response = server_fetch(input, init2);
    response.catch(noop);
    return response;
  };
}
function normalize_fetch_input(info, init2, url2) {
  if (info instanceof Request) return info;
  return new Request(typeof info === "string" ? new URL(info, url2) : info, init2);
}
async function internal_fetch(request, state) {
  if (request.signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
  const subrequest_state = fork_state_for_subrequest(state);
  if (!request.signal) return await respond$1(request, subrequest_state);
  let remove_abort_listener = noop;
  const abort_promise = new Promise((_, reject) => {
    const on_abort = /* @__PURE__ */ __name(() => {
      reject(new DOMException("The operation was aborted.", "AbortError"));
    }, "on_abort");
    request.signal.addEventListener("abort", on_abort, { once: true });
    remove_abort_listener = /* @__PURE__ */ __name(() => request.signal.removeEventListener("abort", on_abort), "remove_abort_listener");
  });
  return Promise.race([respond$1(request, subrequest_state), abort_promise]).finally(remove_abort_listener);
}
function get_public_env(request) {
  const env2 = rendered_env;
  payload ??= uneval(env2);
  etag ??= `W/${Date.now()}`;
  headers ??= new Headers({
    "content-type": "application/javascript; charset=utf-8",
    etag
  });
  if (request.headers.get("if-none-match") === etag) return new Response(void 0, {
    status: 304,
    headers
  });
  return new Response(`export const env=${payload}`, { headers });
}
async function internal_respond(request, state) {
  const url2 = new URL(request.url);
  const is_route_resolution_request = has_resolution_suffix2(url2.pathname);
  const is_data_request = has_data_suffix2(url2.pathname);
  const remote_id = get_remote_id(url2);
  {
    const request_origin = request.headers.get("origin");
    const self_origin = get_self_origin(void 0, url2.origin);
    if (remote_id) {
      if (is_remote_forbidden({
        request,
        request_origin,
        self_origin
      })) return Response.json({ message: "Cross-site remote requests are forbidden" }, { status: 403 });
    } else if (is_csrf_forbidden({
      request,
      request_origin,
      self_origin,
      trusted_origins: options.csrf_trusted_origins
    })) {
      const message = `Cross-site ${request.method} form submissions are forbidden`;
      const opts = { status: 403 };
      if (request.headers.get("accept") === "application/json") return Response.json({ message }, opts);
      return text(message, opts);
    }
  }
  let invalidated_data_nodes;
  let skip_route_resolution = false;
  let is_route_id_resolution_request = false;
  if (is_route_resolution_request) {
    url2.pathname = strip_resolution_suffix2(url2.pathname);
    is_route_id_resolution_request = is_route_id_resolution_path(url2.pathname);
  } else if (is_data_request) {
    url2.pathname = strip_data_suffix2(url2.pathname) + (url2.searchParams.get("x-sveltekit-trailing-slash") === "1" ? "/" : "") || "/";
    url2.searchParams.delete(TRAILING_SLASH_PARAM);
    invalidated_data_nodes = url2.searchParams.get(INVALIDATED_PARAM)?.split("").map((node) => node === "1");
    url2.searchParams.delete(INVALIDATED_PARAM);
  } else if (remote_id) {
    const pathname = request.headers.get("x-sveltekit-pathname");
    if (pathname === null) skip_route_resolution = true;
    else {
      url2.pathname = pathname;
      url2.search = request.headers.get("x-sveltekit-search") ?? "";
    }
  }
  for (const key of url2.searchParams.keys()) if (key.startsWith("x-sveltekit-")) return text(`Cannot use reserved query parameter "${key}"`, { status: 400 });
  const headers2 = {};
  const { cookies, new_cookies, get_cookie_header, set_internal, set_trailing_slash } = get_cookies(request, url2);
  const event = {
    cookies,
    fetch: null,
    getClientAddress: state.getClientAddress || (() => {
      client_address_unsupported({ adapter: "@sveltejs/adapter-cloudflare" });
    }),
    locals: {},
    params: {},
    platform: state.emulator?.platform ? await state.emulator.platform({
      config: {},
      prerender: !!state.prerendering?.fallback
    }) : state.platform,
    request,
    route: { id: null },
    setHeaders: /* @__PURE__ */ __name((new_headers) => {
      for (const key in new_headers) {
        const lower = key.toLowerCase();
        const value = new_headers[key];
        if (lower === "set-cookie") set_headers_cookie();
        else if (lower in headers2) {
          if (lower === "server-timing") headers2[lower] += ", " + value;
          else header_already_set({ name: key });
        } else {
          headers2[lower] = value;
          if (state.prerendering && lower === "cache-control") state.prerendering.cache = value;
        }
      }
    }, "setHeaders"),
    url: url2,
    isDataRequest: is_data_request,
    isSubRequest: state.depth > 0,
    isRemoteRequest: !!remote_id
  };
  event.fetch = create_fetch({
    event,
    state,
    get_cookie_header,
    set_internal
  });
  let resolved_path = url2.pathname;
  if (!remote_id && !is_route_id_resolution_request) {
    const prerendering_reroute_state = state.prerendering?.inside_reroute;
    try {
      if (state.prerendering) state.prerendering.inside_reroute = true;
      resolved_path = await hooks.reroute({
        url: new URL(url2),
        fetch: event.fetch
      }) ?? url2.pathname;
      if (!manifest.routes.length && resolved_path !== url2.pathname) state.rerouted_url = denormalise_url({
        request_url: request.url,
        resolved_path,
        is_data_request,
        is_route_resolution_request
      }).toString();
    } catch {
      return text("Internal Server Error", { status: 500 });
    } finally {
      if (state.prerendering) state.prerendering.inside_reroute = prerendering_reroute_state;
    }
  }
  let resolve_opts = {
    transformPageChunk: default_transform,
    filterSerializedResponseHeaders: default_filter,
    preload: default_preload
  };
  let trailing_slash = "never";
  let page_nodes;
  try {
    resolved_path = decode_pathname(resolved_path);
  } catch {
    resolved_path = null;
    return await handle();
  }
  if (resolved_path !== decode_pathname(url2.pathname) && !state.prerendering?.fallback && has_prerendered_path(resolved_path)) {
    const url3 = denormalise_url({
      request_url: request.url,
      resolved_path,
      is_data_request,
      is_route_resolution_request
    });
    try {
      const response = await fetch(new Request(url3, request), { redirect: "manual" });
      const headers3 = new Headers(response.headers);
      if (headers3.has("content-encoding")) {
        headers3.delete("content-encoding");
        headers3.delete("content-length");
      }
      return new Response(response.body, {
        headers: headers3,
        status: response.status,
        statusText: response.statusText
      });
    } catch (error2) {
      return await handle_fatal_error(event, state, error2);
    }
  }
  let route = null;
  if (is_route_resolution_request) {
    if (is_route_id_resolution_request) return resolve_route_by_id(extract_route_id(resolved_path), new URL(request.url));
    return resolve_route(resolved_path, new URL(request.url));
  }
  if (resolved_path === `/_app/env.js`) return get_public_env(request);
  if (!remote_id && resolved_path.startsWith(`/_app`)) {
    const headers3 = new Headers();
    headers3.set("cache-control", "public, max-age=0, must-revalidate");
    return text("Not found", {
      status: 404,
      headers: headers3
    });
  }
  if (!state.prerendering?.fallback && !skip_route_resolution) try {
    const matchers = await manifest.matchers();
    const result = find_route(resolved_path, manifest.routes, matchers);
    if (result) {
      route = result.route;
      event.route = { id: route.id };
      event.params = result.params;
    }
  } catch (e) {
    return await handle_fatal_error(event, state, e);
  }
  try {
    page_nodes = route?.page ? new PageNodes(await load_page_nodes(route.page)) : void 0;
    if (route && !remote_id) {
      if (url2.pathname === "" || url2.pathname === "/") trailing_slash = "always";
      else if (page_nodes) trailing_slash = page_nodes.trailing_slash();
      else if (route.endpoint) trailing_slash = (await route.endpoint()).trailingSlash ?? "never";
      if (!is_data_request) {
        const normalized = normalize_path(url2.pathname, trailing_slash);
        if (normalized !== url2.pathname && !state.prerendering?.fallback) return new Response(void 0, {
          status: 308,
          headers: {
            "x-sveltekit-normalize": "1",
            location: relative_pathname(url2.pathname, normalized) + (url2.search === "?" ? "" : url2.search)
          }
        });
      }
      if (state.before_handle || state.emulator?.platform) {
        let config = {};
        let prerender2 = false;
        if (route.endpoint) {
          const node = await route.endpoint();
          config = node.config ?? config;
          prerender2 = node.prerender ?? prerender2;
        } else if (page_nodes) {
          config = page_nodes.get_config() ?? config;
          prerender2 = state.prerender_default = page_nodes.prerender();
        }
        if (state.emulator?.platform) event.platform = await state.emulator.platform({
          config,
          prerender: prerender2
        });
        if (state.before_handle) return await state.before_handle(event, config, prerender2, handle);
      }
    }
    return await handle();
  } catch (e) {
    if (e instanceof Redirect) try {
      const response = is_data_request || remote_id ? redirect_json_response(e) : route?.page && is_action_json_request(event) ? action_json_redirect(e) : redirect_response(e.status, e.location);
      add_cookies_to_headers(response.headers, new_cookies.values());
      return response;
    } catch (err) {
      return await handle_fatal_error(event, state, err);
    }
    return await handle_fatal_error(event, state, e);
  }
  async function handle() {
    set_trailing_slash(trailing_slash);
    if (state.prerendering && !state.prerendering.fallback && !state.prerendering.inside_reroute) disable_search(url2);
    const response = await record_span({
      name: "sveltekit.handle.root",
      attributes: {
        "http.route": event.route.id || "unknown",
        "http.method": event.request.method,
        "http.url": event.url.href,
        "sveltekit.is_data_request": is_data_request,
        "sveltekit.is_sub_request": event.isSubRequest
      },
      fn: /* @__PURE__ */ __name(async (root_span) => {
        const traced_event = {
          ...event,
          tracing: {
            enabled: false,
            root: root_span,
            current: root_span
          }
        };
        return await with_request_store({
          event: traced_event,
          state
        }, () => hooks.handle({
          event: traced_event,
          resolve: /* @__PURE__ */ __name((event2, opts) => {
            return record_span({
              name: "sveltekit.resolve",
              attributes: { "http.route": event2.route.id || "unknown" },
              fn: /* @__PURE__ */ __name((resolve_span) => {
                return with_request_store(null, () => resolve2(merge_tracing(event2, resolve_span), page_nodes, opts).then((response2) => {
                  for (const key in headers2) {
                    const value = headers2[key];
                    response2.headers.set(key, value);
                  }
                  add_cookies_to_headers(response2.headers, new_cookies.values());
                  if (state.prerendering && event2.route.id !== null) response2.headers.set("x-sveltekit-routeid", encodeURI(event2.route.id));
                  resolve_span.setAttributes({
                    "http.response.status_code": response2.status,
                    "http.response.body.size": response2.headers.get("content-length") || "unknown"
                  });
                  return response2;
                }));
              }, "fn")
            });
          }, "resolve")
        }));
      }, "fn")
    });
    if (response.status === 200 && response.headers.has("etag")) {
      let if_none_match_value = request.headers.get("if-none-match");
      if (if_none_match_value?.startsWith('W/"')) if_none_match_value = if_none_match_value.substring(2);
      const etag2 = response.headers.get("etag");
      if (if_none_match_value === etag2) {
        const headers3 = new Headers({ etag: etag2 });
        for (const key of [
          "cache-control",
          "content-location",
          "date",
          "expires",
          "vary"
        ]) {
          const value = response.headers.get(key);
          if (value) headers3.set(key, value);
        }
        for (const cookie of response.headers.getSetCookie()) headers3.append("set-cookie", cookie);
        return new Response(void 0, {
          status: 304,
          headers: headers3
        });
      }
    }
    if (is_data_request && response.status >= 300 && response.status <= 308) {
      const location = response.headers.get("location");
      if (location) return redirect_json_response(new Redirect(response.status, location));
    }
    return response;
  }
  __name(handle, "handle");
  async function resolve2(event2, page_nodes2, opts) {
    try {
      if (opts) resolve_opts = {
        transformPageChunk: opts.transformPageChunk || default_transform,
        filterSerializedResponseHeaders: opts.filterSerializedResponseHeaders || default_filter,
        preload: opts.preload || default_preload
      };
      if (resolved_path === null) return await respond_with_error({
        event: event2,
        state,
        error: new SvelteKitError(400, "Malformed URI", `Failed to decode URI: ${event2.url.pathname}`),
        resolve_opts
      });
      if (state.prerendering?.fallback) return await render_response({
        event: event2,
        state,
        page_config: {
          ssr: false,
          csr: true
        },
        status: 200,
        error: null,
        branch: [{
          node: await manifest.nodes[0](),
          data: null,
          server_data: null
        }],
        fetched: [],
        resolve_opts,
        data_serializer: server_data_serializer(event2, state)
      });
      if (remote_id) return await handle_remote_call(event2, state, remote_id);
      if (route) {
        const method = event2.request.method;
        let response2;
        if (is_data_request) response2 = await render_data(event2, state, route, invalidated_data_nodes, trailing_slash);
        else {
          let endpoint;
          if (route.endpoint && (!route.page || !state.prerendering && is_endpoint_request(event2))) {
            endpoint = await route.endpoint();
            if (route.page && (method === "GET" || method === "HEAD" || method === "POST")) {
              if (!(method === "POST" ? !!(endpoint.POST || endpoint.fallback) : !!(endpoint.GET || endpoint.fallback || method === "HEAD" && endpoint.HEAD))) endpoint = void 0;
            }
          }
          if (endpoint) response2 = await render_endpoint(event2, state, endpoint);
          else if (route.page) {
            if (!page_nodes2) throw new Error("page_nodes not found. This should never happen");
            else if (page_methods.has(method)) response2 = await render_page(event2, state, route.page, page_nodes2, resolve_opts);
            else {
              const allowed_methods2 = new Set(allowed_page_methods);
              if ((await manifest.nodes[route.page.leaf]())?.server?.actions) allowed_methods2.add("POST");
              if (method === "OPTIONS") response2 = new Response(null, {
                status: 204,
                headers: { allow: Array.from(allowed_methods2.values()).join(", ") }
              });
              else {
                const mod = [...allowed_methods2].reduce((acc, curr) => {
                  acc[curr] = true;
                  return acc;
                }, {});
                response2 = method_not_allowed(mod, method);
              }
            }
          } else throw new Error("Route is neither page nor endpoint. This should never happen");
        }
        if ((request.method === "GET" || request.method === "HEAD") && route.page && route.endpoint) {
          const vary = response2.headers.get("vary")?.split(",")?.map((v) => v.trim().toLowerCase());
          if (!(vary?.includes("accept") || vary?.includes("*"))) {
            response2 = new Response(response2.body, {
              status: response2.status,
              statusText: response2.statusText,
              headers: new Headers(response2.headers)
            });
            response2.headers.append("Vary", "Accept");
          }
        }
        return response2;
      }
      if (state.error && event2.isSubRequest) {
        const headers3 = new Headers(request.headers);
        headers3.set("x-sveltekit-error", "true");
        return await fetch(request, {
          headers: headers3,
          redirect: "manual"
        });
      }
      if (state.error) return text("Internal Server Error", { status: 500 });
      if (state.depth === 0) {
        if (!state.prerendering && is_data_request && invalidated_data_nodes?.length === 1 && invalidated_data_nodes[0]) return await render_data(event2, state, { page: {
          layouts: [],
          leaf: 0
        } }, invalidated_data_nodes, "ignore");
        if (non_html_fetch_destinations.has(event2.request.headers.get("sec-fetch-dest") ?? "")) return text("Not Found", {
          status: 404,
          headers: { vary: "Sec-Fetch-Dest" }
        });
        return await respond_with_error({
          event: event2,
          state,
          error: new SvelteKitError(404, "Not Found", `Not found: ${event2.url.pathname}`),
          resolve_opts
        });
      }
      if (state.prerendering) return text("not found", { status: 404 });
      const response = await fetch(request, { redirect: "manual" });
      return new Response(response.body, response);
    } catch (e) {
      return await handle_fatal_error(event2, state, e);
    } finally {
      event2.cookies.set = () => {
        cookies_set_after_response();
      };
      event2.setHeaders = () => {
        set_headers_after_response();
      };
    }
  }
  __name(resolve2, "resolve");
}
function load_page_nodes(page2) {
  return Promise.all([...page2.layouts.map((n) => n == void 0 ? n : manifest.nodes[n]()), manifest.nodes[page2.leaf]()]);
}
function propagate_context(fn) {
  return async (req, ...rest) => {
    if (otel === null) return fn(req, ...rest);
    const { propagation, context: context3 } = await otel;
    const c = propagation.extract(context3.active(), Object.fromEntries(req.headers));
    return context3.with(c, async () => {
      return await fn(req, ...rest);
    });
  };
}
function denormalise_url({ request_url, resolved_path, is_data_request, is_route_resolution_request }) {
  const url2 = new URL(request_url);
  url2.pathname = is_data_request ? add_data_suffix2(resolved_path) : is_route_resolution_request ? add_resolution_suffix2(resolved_path) : resolved_path;
  return url2;
}
async function init() {
  await (init_promise ??= (async () => {
    try {
      const module2 = await get_hooks();
      set_hooks({
        handle: module2.handle || (({ event, resolve: resolve2 }) => resolve2(event)),
        handleError: module2.handleError || (({ kind, error: error2, issues }) => {
          if (kind === "validation") {
            console.error("Remote function schema validation failed:", issues);
            return;
          }
          if (kind !== "unknown") return;
          let e = error2;
          while (e instanceof Error) {
            if (e.stack) console.error(e.stack);
            e = e.cause;
          }
          if (e) console.error(String(e));
        }),
        handleFetch: module2.handleFetch || (({ request, fetch: fetch2 }) => fetch2(request)),
        reroute: module2.reroute || noop
      });
      init_transport(module2.transport ?? {});
      if (module2.init) await module2.init();
    } catch (e) {
      throw e;
    }
  })());
}
async function respond_to(request, options2) {
  const request_state = create_request_state(options2);
  const response = await respond$1(request, request_state);
  if (request_state.rerouted_url) response.headers.set(REROUTED_URL_HEADER, request_state.rerouted_url);
  if (request.method === "HEAD" && response.body !== null) {
    response.body.cancel().catch(noop);
    return new Response(null, response);
  }
  return response;
}
function serialise(fn) {
  let current = null;
  return async (...args) => {
    const { promise, resolve: resolve2 } = Promise.withResolvers();
    const previous = current;
    current = promise;
    await previous;
    return fn(...args).finally(resolve2);
  };
}
var error_template_default, options, ROUTES_PREFIX, NULL_BODY_STATUS, s, escape_html_attr_dict, escape_html_dict, escape_regex, escape_html_attr_regex, escape_html_regex, replacements2, pattern, array, quoted, crypto_pattern, BaseProvider, CspProvider, CspReportOnlyProvider, Csp, afterNavigate, Props, RenderNode, Head, valid_layout_exports, valid_page_exports, valid_layout_server_exports, valid_page_server_exports, valid_server_exports, validate_layout_exports, validate_page_exports, validate_layout_server_exports, validate_page_server_exports, PageNodes, MAX_DEPTH, mutating_form_methods, payload, etag, headers, default_transform, default_filter, default_preload, non_html_fetch_destinations, page_methods, allowed_page_methods, respond$1, init_promise, respond;
var init_instance = __esm({
  ".svelte-kit/output/server/chunks/instance.js"() {
    init_internal2();
    init_server_errors();
    init_config();
    init_server22();
    init_exports();
    init_internal();
    init_server2();
    init_devalue();
    init_dist();
    error_template_default = /* @__PURE__ */ __name(({ status, message }) => '<!doctype html>\n<html lang="en">\n	<head>\n		<meta charset="utf-8" />\n		<title>' + message + `</title>

		<style>
			body {
				--bg: white;
				--fg: #222;
				--divider: #ccc;
				background: var(--bg);
				color: var(--fg);
				font-family:
					system-ui,
					-apple-system,
					BlinkMacSystemFont,
					'Segoe UI',
					Roboto,
					Oxygen,
					Ubuntu,
					Cantarell,
					'Open Sans',
					'Helvetica Neue',
					sans-serif;
				display: flex;
				align-items: center;
				justify-content: center;
				height: 100vh;
				margin: 0;
			}

			.error {
				display: flex;
				align-items: center;
				max-width: 32rem;
				margin: 0 1rem;
			}

			.status {
				font-weight: 200;
				font-size: 3rem;
				line-height: 1;
				position: relative;
				top: -0.05rem;
			}

			.message {
				border-left: 1px solid var(--divider);
				padding: 0 0 0 1rem;
				margin: 0 0 0 1rem;
				min-height: 2.5rem;
				display: flex;
				align-items: center;
			}

			.message h1 {
				font-weight: 400;
				font-size: 1em;
				margin: 0;
			}

			@media (prefers-color-scheme: dark) {
				body {
					--bg: #222;
					--fg: #ddd;
					--divider: #666;
				}
			}
		</style>
	</head>
	<body>
		<div class="error">
			<span class="status">` + status + '</span>\n			<div class="message">\n				<h1>' + message + "</h1>\n			</div>\n		</div>\n	</body>\n</html>\n", "error_template_default");
    options = {
      app_template_contains_nonce: false,
      csp: {
        "mode": "auto",
        "directives": {
          "upgrade-insecure-requests": false,
          "block-all-mixed-content": false
        },
        "reportOnly": {
          "upgrade-insecure-requests": false,
          "block-all-mixed-content": false
        }
      },
      csrf_trusted_origins: [],
      service_worker_options: void 0,
      templates: {
        app: /* @__PURE__ */ __name(({ head: head2, body, assets: assets3, nonce, env: env2 }) => '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8" />\n    <link rel="icon" href="' + assets3 + '/favicon.png" type="image/svg+xml" />\n    <meta name="viewport" content="width=device-width, initial-scale=1" />\n    <meta name="generator" content="SvelteKit" />\n    ' + head2 + '\n  </head>\n  <body data-sveltekit-preload-data="hover" class="antialiased">\n    <div style="display: contents">' + body + "</div>\n  </body>\n</html>\n", "app"),
        error: error_template_default
      }
    };
    __name(get_hooks, "get_hooks");
    __name(render_endpoint, "render_endpoint");
    __name(is_endpoint_request, "is_endpoint_request");
    __name(compact, "compact");
    ROUTES_PREFIX = "/routes";
    __name(route_id_resolution_pathname, "route_id_resolution_pathname");
    __name(is_route_id_resolution_path, "is_route_id_resolution_path");
    __name(extract_route_id, "extract_route_id");
    __name(build_error_chain, "build_error_chain");
    __name(nearest_error_pages, "nearest_error_pages");
    __name(create_async_iterator, "create_async_iterator");
    __name(server_data_serializer, "server_data_serializer");
    __name(server_data_serializer_json, "server_data_serializer_json");
    NULL_BODY_STATUS = [
      101,
      103,
      204,
      205,
      304
    ];
    __name(load_server_data, "load_server_data");
    __name(load_data, "load_data");
    __name(create_universal_fetch, "create_universal_fetch");
    __name(hash, "hash");
    __name(hash_request, "hash_request");
    s = JSON.stringify;
    escape_html_attr_dict = {
      "&": "&amp;",
      '"': "&quot;"
    };
    escape_html_dict = {
      "&": "&amp;",
      "<": "&lt;"
    };
    escape_regex = /* @__PURE__ */ __name((dict) => new RegExp(`[${Object.keys(dict).join("")}]|\\p{Surrogate}`, "gu"), "escape_regex");
    escape_html_attr_regex = escape_regex(escape_html_attr_dict);
    escape_html_regex = escape_regex(escape_html_dict);
    __name(escape_html2, "escape_html");
    replacements2 = {
      "<": "\\u003C",
      "\u2028": "\\u2028",
      "\u2029": "\\u2029"
    };
    pattern = new RegExp(`[${Object.keys(replacements2).join("")}]`, "g");
    __name(serialize_data, "serialize_data");
    array = /* @__PURE__ */ new Uint8Array(16);
    __name(generate_nonce, "generate_nonce");
    __name(sha2562, "sha256");
    quoted = /* @__PURE__ */ new Set([
      "self",
      "unsafe-eval",
      "unsafe-hashes",
      "unsafe-inline",
      "none",
      "strict-dynamic",
      "report-sample",
      "wasm-unsafe-eval",
      "script"
    ]);
    crypto_pattern = /^(nonce|sha\d\d\d)-/;
    BaseProvider = class {
      static {
        __name(this, "BaseProvider");
      }
      /** @type {boolean} */
      #use_hashes;
      /** @type {boolean} */
      script_needs_csp;
      /** @type {boolean} */
      #script_src_needs_csp;
      /** @type {boolean} */
      #script_src_elem_needs_csp;
      /** @type {boolean} */
      style_needs_csp;
      /** @type {boolean} */
      #style_src_needs_csp;
      /** @type {boolean} */
      #style_src_attr_needs_csp;
      /** @type {boolean} */
      #style_src_elem_needs_csp;
      /** @type {import('types').CspDirectives} */
      #directives;
      /** @type {Set<import('types').Csp.Source>} */
      #script_src = /* @__PURE__ */ new Set();
      /** @type {Set<import('types').Csp.Source>} */
      #script_src_elem = /* @__PURE__ */ new Set();
      /** @type {Set<import('types').Csp.Source>} */
      #style_src = /* @__PURE__ */ new Set();
      /** @type {Set<import('types').Csp.Source>} */
      #style_src_attr = /* @__PURE__ */ new Set();
      /** @type {Set<import('types').Csp.Source>} */
      #style_src_elem = /* @__PURE__ */ new Set();
      /** @type {boolean} */
      script_needs_nonce;
      /** @type {boolean} */
      style_needs_nonce;
      /** @type {boolean} */
      script_needs_hash;
      /**
      * @param {boolean} use_hashes
      * @param {import('types').CspDirectives} directives
      */
      constructor(use_hashes, directives) {
        this.#use_hashes = use_hashes;
        this.#directives = directives;
        const d = this.#directives;
        const effective_script_src = d["script-src"] || d["default-src"];
        const script_src_elem = d["script-src-elem"];
        const effective_style_src = d["style-src"] || d["default-src"];
        const style_src_attr = d["style-src-attr"];
        const style_src_elem = d["style-src-elem"];
        const style_needs_csp = /* @__PURE__ */ __name((directive) => !!directive && !directive.some((value) => value === "unsafe-inline"), "style_needs_csp");
        const script_needs_csp = /* @__PURE__ */ __name((directive) => !!directive && (!directive.some((value) => value === "unsafe-inline") || directive.some((value) => value === "strict-dynamic")), "script_needs_csp");
        this.#script_src_needs_csp = script_needs_csp(effective_script_src);
        this.#script_src_elem_needs_csp = script_needs_csp(script_src_elem);
        this.#style_src_needs_csp = style_needs_csp(effective_style_src);
        this.#style_src_attr_needs_csp = style_needs_csp(style_src_attr);
        this.#style_src_elem_needs_csp = style_needs_csp(style_src_elem);
        this.script_needs_csp = this.#script_src_needs_csp || this.#script_src_elem_needs_csp;
        this.style_needs_csp = this.#style_src_needs_csp || this.#style_src_attr_needs_csp || this.#style_src_elem_needs_csp;
        this.script_needs_nonce = this.script_needs_csp && !this.#use_hashes;
        this.style_needs_nonce = this.style_needs_csp && !this.#use_hashes;
        this.script_needs_hash = this.script_needs_csp && this.#use_hashes;
      }
      /** @param {CspSource} source */
      add_script(source) {
        if (this.#script_src_needs_csp) this.#script_src.add(source);
        if (this.#script_src_elem_needs_csp) this.#script_src_elem.add(source);
      }
      /** @param {CspSource} source */
      add_style(source) {
        if (!this.style_needs_csp) return;
        if (this.#style_src_needs_csp) this.#style_src.add(source);
        if (this.#style_src_attr_needs_csp) this.#style_src_attr.add(source);
        if (this.#style_src_elem_needs_csp) {
          const sha256_empty_comment_hash = "sha256-9OlNO0DNEeaVzHL4RZwCLsBHA8WBQ8toBp/4F5XV2nc=";
          const d = this.#directives;
          if (d["style-src-elem"] && !d["style-src-elem"].includes(sha256_empty_comment_hash) && !this.#style_src_elem.has(sha256_empty_comment_hash)) this.#style_src_elem.add(sha256_empty_comment_hash);
          if (source !== sha256_empty_comment_hash) this.#style_src_elem.add(source);
        }
      }
      /**
      * @param {boolean} [is_meta]
      */
      get_header(is_meta = false) {
        const header = [];
        const directives = { ...this.#directives };
        const merge_sources = /* @__PURE__ */ __name((key, sources, base) => {
          if (sources.size > 0) directives[key] = [...base || [], ...sources];
        }, "merge_sources");
        merge_sources("style-src", this.#style_src, directives["style-src"] || directives["default-src"]);
        merge_sources("style-src-attr", this.#style_src_attr, directives["style-src-attr"]);
        merge_sources("style-src-elem", this.#style_src_elem, directives["style-src-elem"]);
        merge_sources("script-src", this.#script_src, directives["script-src"] || directives["default-src"]);
        merge_sources("script-src-elem", this.#script_src_elem, directives["script-src-elem"]);
        for (const key in directives) {
          if (is_meta && (key === "frame-ancestors" || key === "report-uri" || key === "sandbox")) continue;
          const value = directives[key];
          if (!value) continue;
          const directive = [key];
          if (Array.isArray(value)) for (const source of value) directive.push(quoted.has(source) || crypto_pattern.test(source) ? `'${source}'` : source);
          header.push(directive.join(" "));
        }
        return header.join("; ");
      }
    };
    CspProvider = class extends BaseProvider {
      static {
        __name(this, "CspProvider");
      }
      get_meta() {
        const content = this.get_header(true);
        if (!content) return;
        return `<meta http-equiv="content-security-policy" content="${escape_html2(content, true)}">`;
      }
    };
    CspReportOnlyProvider = class extends BaseProvider {
      static {
        __name(this, "CspReportOnlyProvider");
      }
      /**
      * @param {boolean} use_hashes
      * @param {import('types').CspDirectives} directives
      */
      constructor(use_hashes, directives) {
        super(use_hashes, directives);
        if (Object.values(directives).some((v) => !!v) && !directives["report-to"]?.length && !directives["report-uri"]?.length) csp_report_only_missing_report();
      }
    };
    Csp = class {
      static {
        __name(this, "Csp");
      }
      /** @readonly */
      nonce = generate_nonce();
      /** @type {CspProvider} */
      csp_provider;
      /** @type {CspReportOnlyProvider} */
      report_only_provider;
      /** @type {boolean} */
      #use_hashes;
      /**
      * @param {import('./types.js').CspConfig} config
      * @param {import('./types.js').CspOpts} opts
      */
      constructor({ mode, directives, reportOnly }, { prerender: prerender2 }) {
        this.#use_hashes = mode === "hash" || mode === "auto" && prerender2;
        this.csp_provider = new CspProvider(this.#use_hashes, directives);
        this.report_only_provider = new CspReportOnlyProvider(this.#use_hashes, reportOnly);
      }
      /**
      * @param {string} content
      * @returns {Promise<CspSource>}
      */
      async #get_source(content) {
        return this.#use_hashes ? `sha256-${await sha2562(content)}` : `nonce-${this.nonce}`;
      }
      get script_needs_hash() {
        return this.csp_provider.script_needs_hash || this.report_only_provider.script_needs_hash;
      }
      get script_needs_nonce() {
        return this.csp_provider.script_needs_nonce || this.report_only_provider.script_needs_nonce;
      }
      get style_needs_nonce() {
        return this.csp_provider.style_needs_nonce || this.report_only_provider.style_needs_nonce;
      }
      /** @param {string} content */
      async add_script(content) {
        if (!this.csp_provider.script_needs_csp && !this.report_only_provider.script_needs_csp) return;
        const source = await this.#get_source(content);
        if (this.csp_provider.script_needs_csp) this.csp_provider.add_script(source);
        if (this.report_only_provider.script_needs_csp) this.report_only_provider.add_script(source);
      }
      /** @param {`sha256-${string}`[]} hashes */
      add_script_hashes(hashes) {
        for (const hash2 of hashes) {
          this.csp_provider.add_script(hash2);
          this.report_only_provider.add_script(hash2);
        }
      }
      /** @param {string} content */
      async add_style(content) {
        if (!this.csp_provider.style_needs_csp && !this.report_only_provider.style_needs_csp) return;
        const source = await this.#get_source(content);
        this.csp_provider.add_style(source);
        this.report_only_provider.add_style(source);
      }
    };
    __name(generate_route_object, "generate_route_object");
    __name(resolve_paths, "resolve_paths");
    __name(client_path, "client_path");
    __name(create_client_import, "create_client_import");
    __name(resolve_route, "resolve_route");
    __name(resolve_route_by_id, "resolve_route_by_id");
    __name(js_headers, "js_headers");
    __name(create_server_routing_response, "create_server_routing_response");
    __name(create_css_import, "create_css_import");
    afterNavigate = noop;
    disallow_on_server("disableScrollHandling", "()");
    disallow_on_server("goto");
    disallow_on_server("invalidate");
    disallow_on_server("invalidateAll", "()");
    disallow_on_server("refreshAll", "()");
    disallow_on_server("preloadCode");
    disallow_on_server("preloadData");
    disallow_on_server("pushState");
    disallow_on_server("replaceState");
    __name(Root, "Root");
    Props = class {
      static {
        __name(this, "Props");
      }
      /** @type {Page} */
      page;
      /**
      * An array of the `+layout.svelte` and `+page.svelte` component instances
      * that currently live on the page — used for capturing and restoring snapshots.
      * It's updated/manipulated through `bind:this` in `Root.svelte`.
      * @type {Array<Record<string, any>>}
      * @deprecated only used for `export const snapshot` — TODO 4.0 get rid
      */
      components = [];
      /** @type {any} */
      form;
      /** @type {App.Error | undefined} */
      error;
      /** @type {RenderNode} */
      tree;
      /** @type {(error: unknown, reset: () => void) => void} */
      onerror;
      /**
      * @param {{
      *   page: Page;
      *   tree: RenderNode;
      *   form: any;
      *   error: App.Error | undefined;
      *   onerror?: (error: unknown, reset: () => void) => void;
      * }} props
      */
      constructor({ page: page2, tree, form, error: error2, onerror = noop }) {
        this.page = page2;
        this.tree = tree;
        this.onerror = onerror;
        this.form = form;
        this.error = error2;
      }
    };
    RenderNode = class {
      static {
        __name(this, "RenderNode");
      }
      /** @type {Component} */
      component;
      /** @type {Component | undefined} */
      error;
      /** @type {Record<string, any>} */
      data = {};
      /** @type {RenderNode | undefined} */
      child;
      /**
      *
      * @param {Component} component
      * @param {Component | undefined} error
      */
      constructor(component4, error2) {
        this.component = component4;
        this.error = error2;
      }
    };
    __name(render_response, "render_response");
    Head = class {
      static {
        __name(this, "Head");
      }
      #rendered;
      /** @type {string[]} */
      #http_equiv = [];
      /** @type {string[]} */
      #link_tags = [];
      /** @type {string[]} */
      #style_tags = [];
      /** @type {string[]} */
      #stylesheet_links = [];
      /**
      * @param {string} rendered
      */
      constructor(rendered) {
        this.#rendered = rendered;
      }
      build() {
        return [
          ...this.#http_equiv,
          ...this.#link_tags,
          this.#rendered,
          ...this.#style_tags,
          ...this.#stylesheet_links
        ].join("\n		");
      }
      /**
      * @param {string} style
      * @param {string[]} attributes
      */
      add_style(style, attributes2) {
        this.#style_tags.push(`<style${attributes2.length ? " " + attributes2.join(" ") : ""}>${style}</style>`);
      }
      /**
      * @param {string} href
      * @param {string[]} attributes
      */
      add_stylesheet(href, attributes2) {
        this.#stylesheet_links.push(`<link href="${href}" ${attributes2.join(" ")}>`);
      }
      /**
      * @param {string} href
      * @param {string[]} attributes
      */
      add_link_tag(href, attributes2) {
        this.#link_tags.push(`<link href="${href}" ${attributes2.join(" ")}>`);
      }
      /** @param {string} tag */
      add_http_equiv(tag) {
        this.#http_equiv.push(tag);
      }
    };
    __name(join_or, "join_or");
    __name(validator, "validator");
    __name(valid_locations, "valid_locations");
    valid_layout_exports = /* @__PURE__ */ new Set([
      "load",
      "prerender",
      "csr",
      "ssr",
      "trailingSlash",
      "config"
    ]);
    valid_page_exports = /* @__PURE__ */ new Set([...valid_layout_exports, "entries"]);
    valid_layout_server_exports = /* @__PURE__ */ new Set([...valid_layout_exports]);
    valid_page_server_exports = /* @__PURE__ */ new Set([
      ...valid_layout_server_exports,
      "actions",
      "entries"
    ]);
    valid_server_exports = /* @__PURE__ */ new Set([
      "GET",
      "POST",
      "PATCH",
      "PUT",
      "DELETE",
      "OPTIONS",
      "HEAD",
      "QUERY",
      "fallback",
      "prerender",
      "trailingSlash",
      "config",
      "entries"
    ]);
    validate_layout_exports = validator(valid_layout_exports);
    validate_page_exports = validator(valid_page_exports);
    validate_layout_server_exports = validator(valid_layout_server_exports);
    validate_page_server_exports = validator(valid_page_server_exports);
    PageNodes = class {
      static {
        __name(this, "PageNodes");
      }
      /** All layout nodes and the page node, if any */
      data;
      /**
      * @param {Array<import('types').SSRNode | undefined>} nodes
      */
      constructor(nodes) {
        this.data = nodes;
      }
      layouts() {
        return this.data.slice(0, -1);
      }
      page() {
        return this.data.at(-1);
      }
      validate() {
        for (const layout of this.layouts()) if (layout) {
          validate_layout_server_exports(layout.server, layout.server_id);
          validate_layout_exports(layout.universal, layout.universal_id);
        }
        const page2 = this.page();
        if (page2) {
          validate_page_server_exports(page2.server, page2.server_id);
          validate_page_exports(page2.universal, page2.universal_id);
        }
      }
      /**
      * @template {'prerender' | 'ssr' | 'csr' | 'trailingSlash'} Option
      * @param {Option} option
      * @returns {(UniversalNode | ServerNode)[Option] | undefined}
      */
      #get_option(option) {
        return this.data.reduce((value, node) => {
          return node?.universal?.[option] ?? node?.server?.[option] ?? value;
        }, void 0);
      }
      csr() {
        return this.#get_option("csr") ?? true;
      }
      ssr() {
        return this.#get_option("ssr") ?? true;
      }
      prerender() {
        return this.#get_option("prerender") ?? false;
      }
      trailing_slash() {
        return this.#get_option("trailingSlash") ?? "never";
      }
      get_config() {
        let current = {};
        for (const node of this.data) {
          if (!node?.universal?.config && !node?.server?.config) continue;
          current = {
            ...current,
            ...node?.server?.config,
            ...node?.universal?.config
          };
        }
        return Object.keys(current).length ? current : void 0;
      }
      should_prerender_data() {
        return this.data.some((node) => node?.server?.load || node?.server?.trailingSlash !== void 0);
      }
    };
    __name(respond_with_error, "respond_with_error");
    __name(static_error_page, "static_error_page");
    __name(handle_fatal_error, "handle_fatal_error");
    MAX_DEPTH = 10;
    __name(render_page, "render_page");
    __name(load_error_components, "load_error_components");
    mutating_form_methods = /* @__PURE__ */ new Set([
      "POST",
      "PUT",
      "PATCH",
      "DELETE"
    ]);
    __name(get_self_origin, "get_self_origin");
    __name(is_csrf_forbidden, "is_csrf_forbidden");
    __name(is_remote_forbidden, "is_remote_forbidden");
    __name(render_data, "render_data");
    __name(json_response, "json_response");
    __name(redirect_json_response, "redirect_json_response");
    __name(generate_cookie_key, "generate_cookie_key");
    __name(get_cookies, "get_cookies");
    __name(domain_matches, "domain_matches");
    __name(path_matches, "path_matches");
    __name(add_cookies_to_headers, "add_cookies_to_headers");
    __name(transient_fields, "transient_fields");
    __name(create_request_state, "create_request_state");
    __name(fork_state_for_subrequest, "fork_state_for_subrequest");
    __name(create_fetch, "create_fetch");
    __name(normalize_fetch_input, "normalize_fetch_input");
    __name(internal_fetch, "internal_fetch");
    __name(get_public_env, "get_public_env");
    default_transform = /* @__PURE__ */ __name(({ html }) => html, "default_transform");
    default_filter = /* @__PURE__ */ __name(() => false, "default_filter");
    default_preload = /* @__PURE__ */ __name(({ type }) => type === "js" || type === "css", "default_preload");
    non_html_fetch_destinations = /* @__PURE__ */ new Set([
      "audio",
      "audioworklet",
      "font",
      "image",
      "json",
      "manifest",
      "paintworklet",
      "report",
      "script",
      "serviceworker",
      "sharedworker",
      "style",
      "track",
      "video",
      "webidentity",
      "worker",
      "xslt"
    ]);
    page_methods = /* @__PURE__ */ new Set([
      "GET",
      "HEAD",
      "POST"
    ]);
    allowed_page_methods = /* @__PURE__ */ new Set([
      "GET",
      "HEAD",
      "OPTIONS"
    ]);
    respond$1 = propagate_context(internal_respond);
    __name(internal_respond, "internal_respond");
    __name(load_page_nodes, "load_page_nodes");
    __name(propagate_context, "propagate_context");
    __name(denormalise_url, "denormalise_url");
    __name(init, "init");
    __name(respond_to, "respond_to");
    __name(serialise, "serialise");
    respond = IN_WEBCONTAINER2 ? serialise(respond_to) : respond_to;
  }
});

// .svelte-kit/output/server/chunks/index-server.js
var init_index_server = __esm({
  ".svelte-kit/output/server/chunks/index-server.js"() {
    init_server22();
  }
});

// .svelte-kit/output/server/chunks/state.js
function context2() {
  return getContext("__request__");
}
var page;
var init_state = __esm({
  ".svelte-kit/output/server/chunks/state.js"() {
    init_server_errors();
    init_server22();
    init_index_server();
    __name(context2, "context");
    page = {
      get data() {
        return context2().page.data;
      },
      get error() {
        return context2().page.error;
      },
      get form() {
        return context2().page.form;
      },
      get params() {
        return context2().page.params;
      },
      get route() {
        return context2().page.route;
      },
      get shallow() {
        return context2().page.shallow;
      },
      get state() {
        return context2().page.state;
      },
      get status() {
        return context2().page.status;
      },
      get url() {
        return context2().page.url;
      }
    };
  }
});

// .svelte-kit/output/server/chunks/config2.js
function monthlyNodeElectricityEuros(costs = NODES) {
  const kwh = costs.nodePowerWatts / 1e3 * costs.hoursPerMonth;
  return Math.round(kwh * costs.kwhpriceCentsEuros * 100) / 100;
}
var SITE, PANELS, NODES;
var init_config2 = __esm({
  ".svelte-kit/output/server/chunks/config2.js"() {
    SITE = {
      name: "Beryllium",
      domain: "beryllium.ovh",
      contactEmail: "admin@beryllium.ovh",
      tagline: "Administration portal & self-hosted infrastructure"
    };
    PANELS = [{
      label: "Pelican Panel",
      href: "https://pelican.beryllium.ovh"
    }];
    NODES = {
      nodePowerWatts: 60,
      kwhpriceCentsEuros: 0.22,
      hoursPerMonth: 720
    };
    __name(monthlyNodeElectricityEuros, "monthlyNodeElectricityEuros");
  }
});

// .svelte-kit/output/server/chunks/index.svelte.js
function getLang() {
  return lang;
}
function currentLocale() {
  return lang === "fr" ? "fr-FR" : "en-GB";
}
function t(path2) {
  const dict = dictionaries[lang] ?? en;
  let value = path2.split(".").reduce((acc, key) => acc == null ? acc : acc[key], dict);
  if (value === void 0) value = path2.split(".").reduce((acc, key) => acc == null ? acc : acc[key], en);
  return value === void 0 ? path2 : value;
}
var en, dictionaries, lang;
var init_index_svelte = __esm({
  ".svelte-kit/output/server/chunks/index.svelte.js"() {
    init_server22();
    en = {
      nav: {
        home: "Home",
        status: "Status",
        services: "Services",
        panels: "Panels",
        openPanels: "Open panels",
        switchTo: "Switch language",
        menu: "Menu"
      },
      common: {
        lastUpdated: "Updated",
        retry: "Retry",
        loading: "Loading\u2026",
        active: "Active",
        inactive: "Inactive",
        online: "Online",
        offline: "Offline",
        unknown: "Unknown",
        backHome: "Back to home"
      },
      footer: {
        tagline: "Self-hosted infrastructure run on an exact-cost cost-sharing basis, with no profit margin.",
        legalTitle: "Legal",
        legal: "Legal notices & cost sharing",
        tos: "Terms of service & acceptable use (AUP)",
        contactTitle: "Technical contact",
        monitored: "Monitored mailbox. Replies within 72 hours in principle.",
        donationsNote: "No donation is required: contributions only cover \u2248 {watts} W \u2248 {priceNode}/month of electricity per node, the VPS bastion and the domain.",
        nonDiffusible: "\xA9 {year} {name} \u2014 Operated individually, non-disclosure status (art. R. 123-232 French Commercial Code).",
        bestEffort: "Best-effort obligation \u2014 no uptime commitment."
      },
      home: {
        heroKicker: "Personal infrastructure \xB7 shared at exact cost",
        heroTitle: "{name}",
        heroSubtitle: "A small, transparent pool of self-hosted machines",
        heroText: "This portal is the public face of a peer-to-peer cost-sharing agreement: nodes are run together and everyone only reimburses their real, documented share of the expenses \u2014 electricity, the intermediary security layers and other subscriptions. No markup, no profit, no hidden fees.",
        ctaStatus: "View live status",
        ctaServices: "What we offer",
        howKicker: "The agreement",
        howTitle: "So, how does it work ?",
        howText: "You will pay a flat rate which is directly linked to the monthly, real expenses made to maintain the infrastructure alive; electricity, security, etc.\nThis rate can vary in accordance with variables such as the electricity price per kwh changes, the growing infrastructure consuming more electricity, or the expansion of the number of subscriptions required to offer services of acceptable quality, but will never exceed the total expenses.\n\nIn exchange, you will have access to any and all currently unused resources within the network.\nThis is subject to fair use and self-control; If unused services were to waste hardware, they would be manually stopped in order to relocate them to other members.\nIf you were to ask for a service that exceeds the infrastructure's current free pool of resources, you will be entitled to pay for any new hardware, which can be split on all members on a voluntary basis.",
        transparencyKicker: "Cost sharing \u2014 franc le franc",
        transparencyTitle: "Where your contribution goes",
        transparencyText: "Monthly contributions for a standard node cover a fractional part of the real running costs only.\nThe full breakdown is published in the legal notices.",
        cardPower: "Electricity per node",
        cardPowerValue: "{priceNode}/month",
        cardPowerNote: "\u2248 {watts} W \xD7 24 h \xD7 30 d \xD7 {priceCents}/kWh. Measured draw from a wattmeter and the technical specifications of each node.",
        cardSecurity: "Intermediary security layers",
        cardSecurityValue: "{priceSecurity}/month",
        cardSecurityNote: "Monthly bill of the security layers that Beryllium provides.",
        cardMiscValue: "{priceMisc}/month",
        cardMisc: "Miscellaneous subscriptions",
        cardMiscNote: "Monthly subscription fees, such as VPN connections or domain names. If relevant, subscription models not following a monthly billing are converted.",
        cardMember: "Your part",
        cardMemberValue: "{priceMember}/month",
        cardMemberNote: "This is the current per-member price, calculated with the function `Math.ceil((e + s + m) / (u + opt))` where e is electricity, s is security and m is misc. u is the current number of users ({userCount}) and opt is used to calculate both the current price (here) and the price if you join (in services).",
        donationsKicker: "Donations",
        donationsTitle: "Entirely optional, always without privilege",
        donationsText: "Donations are 100% voluntary and non-compulsory. They grant no service tier, no capacity, no priority \u2014 declining one never degrades your service or gets you removed.\nFunds are held strictly as an emergency hardware safety cushion (disk, PSU, unexpected failure) or reinvested in the infrastructure for everyone, except if the donator explicitly says their donation is a personal gift to the administrator.\nThey are never income, and will never be considered as such.",
        donationsCta: "Support the hardware",
        donationsLink: "Read the donations clause",
        statusKicker: "Live",
        statusTitle: "Infrastructure at a glance",
        statusText: "Node telemetry is aggregated server-side and refreshed every 20 seconds.",
        statusCta: "Open the status dashboard"
      },
      status: {
        kicker: "Live monitoring",
        title: "Infrastructure status",
        subtitle: "Public view of the machines hosting your services and in-between security nodes.",
        nodesLabel: "Nodes",
        nodesCount: "{online}/{total} online",
        monitorsLabel: "Monitors",
        monitorsCount: "{up}/{total} up",
        monitorsHeading: "Monitored network points",
        updatedLabel: "Updated",
        refresh: "Refresh ({seconds}s)",
        refreshing: "Refreshing\u2026",
        loadingTitle: "Loading live data\u2026",
        loadingText: "Contacting the monitoring hubs \u2014 the dashboard fills in as soon as they answer.",
        slowLoadTitle: "Still waiting for the hubs\u2026",
        slowLoadText: "Beszel can take a while to answer (password authentication). The data will appear here automatically.",
        refreshFailed: "Refresh failed \u2014 showing the last data received.",
        nodesHeading: "Supervised nodes",
        unavailableTitle: "Telemetry unavailable",
        unavailableText: "The monitoring hubs cannot be reached right now. Check your network and try again in a moment.",
        lastReceived: "Last data received {when}",
        costNote: 'Cost basis and contributions are documented in the <a href="/legal" class="text-iris hover:underline">legal notices</a>.',
        cpu: "CPU",
        memory: "Memory",
        disk: "Disk",
        updated: "Updated",
        specsHeading: "Hardware specs",
        cpuModel: "CPU model",
        cpuCores: "CPU cores",
        cores: " cores",
        threads: " threads",
        unknown: "Unknown",
        upFor: "UP for {duration}",
        lastIncident: "Last incident: {date} ({duration})"
      },
      services: {
        kicker: "Offerings",
        title: "Services",
        subtitle: "What can be provided on this infrastructure. Availability is best-effort and bound by the terms of service. Price is automatically calculated based on income (number of users) and expenses (electricity, subscriptions...) and is accounting for your application.",
        filterByCategory: "Filter by category",
        filterAll: "All",
        exampleBadge: "EXAMPLE \u2014 replace with your own service",
        exampleName: "Example: managed game server",
        exampleTagline: "A ready-to-copy template for your own services",
        exampleDescription: "Describe the service here: what it is, who it is for, how it works, and any limits. Duplicate this card, edit the fields, and you have a new service.",
        featuresTitle: "Included",
        exampleFeatures: [
          "Dedicated slot on a shared node, backed up weekly",
          "Configuration and updates handled for you",
          "Access panel with live metrics",
          "Best-effort support by email"
        ],
        examplepriceCents: "from {priceNode}/month \u2014 exact-cost share",
        examplepriceCentsNote: "Set your own pricing model or leave it as \u201Con request\u201D.",
        contactCta: "Interested? Contact {email}"
      },
      legal: {
        kicker: "Regulatory information",
        title: "Legal notices",
        updated: "Last updated: {date}",
        sections: [
          {
            h: "1. Site publisher",
            p: [
              "This site is published on an <strong>individual, non-commercial</strong> basis by the operator of the infrastructure (the \u201CPublisher\u201D), a natural person acting outside any commercial activity.",
              "Pursuant to <strong>article R. 123-232 of the French Commercial Code</strong>, the Publisher holds <strong>non-disclosure status (<em>statut non diffusible</em>)</strong>: their home address is therefore not published on this site nor in public registries. Official requests may be addressed to the Publisher through judicial or administrative channels; their identity is known to the competent authorities.",
              'Monitored technical contact: <a href="mailto:{email}">{email}</a> \u2014 replies within 72 hours in principle.'
            ]
          },
          {
            h: "2. Hosting",
            p: ["Services are hosted on machines operated directly by the Publisher (bare metal located in France), complemented by a VPS \u201Cbastion\u201D providing entry through encrypted tunnels (Pangolin / reverse proxy). Third-party VPS and domain providers are hosting and electronic-communication service providers within the meaning of the French LCEN law."]
          },
          {
            h: "3. Cost sharing \u2014 reimbursement at exact cost (<em>au franc le franc</em>)",
            p: [
              "This site is the public portal of a <strong>cost-sharing agreement</strong> between the Publisher and the people hosted. Monthly contributions for standard nodes cover <strong>strictly a fractional part of the real expenses</strong> of the infrastructure, and nothing else:",
              "<ul><li><strong>Electricity</strong> \u2014 average measured draw of about {watts} W per standard node, i.e. <strong>\u2248 {electricity}/month</strong> at {priceCents}/kWh ({watts} W \xD7 24 h \xD7 30 d \xD7 {priceCents}/kWh).</li><li><strong>VPS bastion &amp; tunnels</strong> \u2014 monthly bill of the entry VPS and tunneling services, split pro rata.</li><li><strong>Domain &amp; associated services</strong> \u2014 annual renewal fees, prorated.</li></ul>",
              "<strong>No commercial markup or profit is applied.</strong> Any rounding only absorbs minor tariff fluctuations. Structural cost increases (electricity, VPS) will be announced with reasonable advance notice and documented here. Any surplus is either deducted at the next cycle or reinvested in hardware, and never constitutes remuneration."
            ]
          },
          {
            h: "4. Donations",
            p: ["Voluntary donations may be offered. They are <strong>100% optional and non-compulsory</strong>: no service, capacity, privilege or tier is attached to a donation, and choosing not to give never degrades your service or causes removal.", "Donations are held strictly as an <strong>emergency hardware safety cushion</strong> (disk replacement, power supply, unexpected failure) or <strong>reinvested</strong> in the infrastructure for the benefit of all participants. They never constitute income."]
          },
          {
            h: "5. Intellectual property",
            p: ["Site content (texts, design, code) is made available under the terms applicable to the project. Third-party software used (Beszel, Pangolin, SvelteKit, etc.) remains subject to its own licence."]
          },
          {
            h: "6. Personal data",
            p: ["This site has no user account, no advertising tracker and no third-party analytics cookie. Only strictly necessary technical data (security connection logs) is processed, in accordance with the French Data Protection Act (loi Informatique et Libert\xE9s) and the GDPR. Logs are kept only as long as necessary for the security of the service and are disclosed solely under a legal obligation."]
          },
          {
            h: "7. Applicable law",
            p: ['These notices are governed by French law. See also the <a href="/tos">terms of service and acceptable use policy</a>.']
          }
        ]
      },
      tos: {
        kicker: "Contract of use",
        title: "Terms of service & acceptable use (AUP)",
        updated: "Last updated: {date}",
        sections: [
          {
            h: "1. Subject & nature of the service",
            p: ['The service provides friendly hosting of virtual machines or applications within a personal infrastructure operating on the <strong>exact-cost reimbursement</strong> principle (see the <a href="/legal">legal notices</a>). It is neither a commercial offer nor a professional service.']
          },
          {
            h: "2. Best-effort obligation \u2014 no SLA",
            p: ["The service is provided \u201Cas is\u201D on a <strong>best-effort</strong> basis, under an <strong>obligation of means</strong>. No availability, throughput, latency or restoration time is guaranteed. In particular:", "<ul><li>no uptime commitment (99.9% or otherwise) is concluded;</li><li>interruptions may occur without notice: maintenance, hardware failure, power or network outage, security incident;</li><li>telemetry displayed on this portal is informational and forms no contractual commitment.</li></ul>"]
          },
          {
            h: "3. Backups \u2014 user responsibility",
            p: ["<strong>The user alone is responsible for keeping an off-site copy of their data</strong> (regular, tested backup outside this infrastructure). Without one, permanent data loss may occur at any time, notably following hardware failure.", "The Publisher may delete any data deemed abusive in volume, non-compliant with these terms, or left inactive, without prior notice or compensation."]
          },
          {
            h: "4. Exclusion of liability",
            p: [
              "To the extent permitted by law, the Publisher declines all liability for:",
              "<ul><li>failure, degradation or replacement of hosted hardware;</li><li>corruption, alteration or total/partial loss of data;</li><li>service interruptions, whatever their duration or cause;</li><li>indirect damages, loss of revenue or prejudice resulting from the service.</li></ul>",
              "The Publisher\u2019s total liability, if any, shall not exceed the priceNode actually collected under the cost-sharing agreement during the month in question."
            ]
          },
          {
            h: "5. Acceptable use policy (AUP)",
            p: ["Access to the infrastructure is strictly conditioned on compliance with this policy. The following are <strong>strictly forbidden</strong>:", "<ul><li>any <strong>illegal use</strong> or hosting of content contrary to French law (child sexual abuse material, hate speech, counterfeiting, fraud, etc.);</li><li><strong>DDoS attacks</strong>, port scanning, intrusion, cracking or any technique targeting an unauthorised third-party system \u2014 including from within this infrastructure;</li><li>creating, distributing or storing <strong>malware</strong>, ransomwares, botnets or attack tooling;</li><li><strong>torrenting / P2P</strong> and any sharing of copyright-protected content;</li><li><strong>spam</strong> or any unsolicited mass messaging;</li><li>durably overloading shared resources (CPU, memory, bandwidth, inodes) to the detriment of other participants;</li><li>any activity liable to prosecution or endangering network security.</li></ul>"]
          },
          {
            h: "6. Sanctions & LCEN compliance",
            p: ["Any violation of this AUP immediately entails <strong>suspension</strong> and, where applicable, <strong>termination</strong> of the service, without notice or refund \u2014 collected sums cover expenses already incurred.", "Pursuant to the French <strong>Law n\xB0 2004-575 of 21 June 2004 for Confidence in the Digital Economy (LCEN), and in particular its article 6</strong>, the Publisher retains connection logs necessary for establishing offences and discloses them to competent judicial or law-enforcement authorities upon lawful request. No prior warning is owed in the case of a characterised offence."]
          },
          {
            h: "7. Changes to these terms",
            p: ["The Publisher may amend these terms at any time for legal, security or service-evolution reasons. The version in force is the one published on this page; continued use after modification constitutes acceptance."]
          },
          {
            h: "8. Applicable law & disputes",
            p: ["These terms are governed by French law. The parties undertake to seek an amicable resolution before any legal action. Failing that, French courts shall have exclusive jurisdiction, subject to the mandatory jurisdiction rules protecting consumers."]
          }
        ]
      },
      error: {
        notFound: "Page not found",
        generic: "Something went wrong",
        fallback: "The requested resource is unavailable."
      }
    };
    dictionaries = {
      en,
      fr: {
        nav: {
          home: "Accueil",
          status: "Statut",
          services: "Services",
          panels: "Panneaux",
          openPanels: "Ouvrir les panneaux",
          switchTo: "Changer de langue",
          menu: "Menu"
        },
        common: {
          lastUpdated: "Mis \xE0 jour",
          retry: "R\xE9essayer",
          loading: "Chargement\u2026",
          active: "Actif",
          inactive: "Inactif",
          online: "En ligne",
          offline: "Hors ligne",
          unknown: "Inconnu",
          backHome: "Retour \xE0 l'accueil"
        },
        footer: {
          tagline: "Infrastructure auto-h\xE9berg\xE9e fonctionnant selon un principe de remboursement de frais au franc le franc, sans marge commerciale.",
          legalTitle: "Informations l\xE9gales",
          legal: "Mentions l\xE9gales & partage des frais",
          tos: "Conditions d'utilisation & usage acceptable (AUP)",
          contactTitle: "Contact technique",
          monitored: "Courriel supervis\xE9. R\xE9ponse sous 72 heures en principe.",
          donationsNote: "Aucun don n'est requis : les contributions servent uniquement \xE0 couvrir {watts} W \u2248 {priceNode}/mois d'\xE9lectricit\xE9 par n\u0153ud, le bastion VPS et le domaine.",
          nonDiffusible: "\xA9 {year} {name} \u2014 \xC9dit\xE9 \xE0 titre individuel, statut non diffusible (art. R. 123-232 C. com.).",
          bestEffort: "Obligation de moyens \u2014 aucun engagement de disponibilit\xE9."
        },
        home: {
          heroKicker: "Infrastructure personnelle \xB7 partag\xE9e au prix co\xFBtant",
          heroTitle: "{name}",
          heroSubtitle: "Un petit pool transparent de machines auto-h\xE9berg\xE9es",
          heroText: "Ce portail est la vitrine publique d'une convention de partage de frais entre pairs : les n\u0153uds sont exploit\xE9s ensemble et chacun ne rembourse que sa quote-part r\xE9elle et document\xE9e des d\xE9penses \u2014 \xE9lectricit\xE9, s\xE9curit\xE9 hors-site et nom(s) de domaine. Sans marge, sans profit, sans frais cach\xE9s.",
          ctaStatus: "Voir le statut en direct",
          ctaServices: "Nos services",
          howKicker: "L'accord",
          howTitle: "Et donc, comment \xE7a marche ?",
          howText: "Vous paierez un forfait mensuel directement li\xE9 aux d\xE9penses r\xE9elles de maintenance de l'infrastructure (\xE9lectricit\xE9, s\xE9curit\xE9, etc).\nCe forfait peut varier en fonction de diff\xE9rents facteurs, tels que le prix de l'\xE9lectricit\xE9 par kWh, la consommation \xE9lectrique croissante de l'infrastructure ou l'augmentation du nombre d'abonnements n\xE9cessaires pour maintenir un niveau de service acceptable, mais ne d\xE9passera jamais le total des d\xE9penses.\n\nEn contrepartie, vous aurez acc\xE8s \xE0 toutes les ressources non utilis\xE9es du r\xE9seau, sous r\xE9serve d'une utilisation raisonnable et d'une autodiscipline.\nSi des services inutilis\xE9s entra\xEEnent un gaspillage de ressources mat\xE9rielles, ils seront arr\xEAt\xE9s manuellement afin de les r\xE9attribuer \xE0 d'autres membres.\nSi vous demandez un service d\xE9passant les ressources disponibles de l'infrastructure, vous devrez prendre en charge le co\xFBt du nouveau mat\xE9riel, qui pourra \xEAtre partag\xE9 entre les membres sur une base volontaire.",
          transparencyKicker: "Partage des frais \u2014 au franc le franc",
          transparencyTitle: "O\xF9 vont vos contributions",
          transparencyText: "Les contributions mensuelles d'un n\u0153ud standard couvrent uniquement une quote-part des d\xE9penses r\xE9elles. Le d\xE9tail complet est publi\xE9 dans les mentions l\xE9gales.",
          cardPower: "\xC9lectricit\xE9 par n\u0153ud",
          cardPowerValue: "{priceNode}/mois",
          cardPowerNote: "\u2248 {watts} W \xD7 24 h \xD7 30 j \xD7 {priceCents}/kWh. Consommation r\xE9elle, sans marge. Donn\xE9e r\xE9colt\xE9e \xE0 partir d'un wattm\xE8tre utilis\xE9 pour des mesures journali\xE8res et de la documentation technique des noeuds utilis\xE9s.",
          cardSecurity: "Couches de s\xE9curit\xE9 hors-site",
          cardSecurityValue: "{priceSecurity}/mois",
          cardSecurityNote: "Facture mensuelle des diff\xE9rentes couches de s\xE9curit\xE9 que propose Beryllium.",
          cardMisc: "Domaine & renouvellements",
          cardMiscValue: "{priceMisc}/mois",
          cardMiscNote: "Frais mensuels de renouvellement, calcul\xE9s \xE0 partir des frais annuels le cas \xE9ch\xE9ant.",
          cardMember: "Votre part",
          cardMemberValue: "{priceMember}/mois",
          cardMemberNote: "Il s'agit du prix actuel par membre, calcul\xE9 avec la fonction `Math.ceil((e + s + m) / (u + opt))` o\xF9 e repr\xE9sente l'\xE9lectricit\xE9, s la s\xE9curit\xE9 et m divers. u repr\xE9sente le nombre actuel d'utilisateurs ({userCount}) et opt \u200B\u200Best utilis\xE9 pour calculer \xE0 la fois le prix actuel (ici) et le prix si vous vous inscrivez (dans les services).",
          donationsKicker: "Dons",
          donationsTitle: "Totalement optionnels, toujours sans privil\xE8ge",
          donationsText: "Les dons sont volontaires \xE0 100 % et non compulsifs. Ils n'apportent aucun service, aucune capacit\xE9, aucune priorit\xE9 \u2014 ne pas en donner ne d\xE9grade jamais votre service ni n'entra\xEEne votre exclusion.\nLes fonds sont exclusivement r\xE9serv\xE9s \xE0 une coussin de s\xE9curit\xE9 mat\xE9rielle d'urgence (disque, alimentation, panne impr\xE9vue) ou r\xE9investis dans l'infrastructure au profit de tous, except\xE9 si le donateur exprime explicitement une volont\xE9 d'un don personnel \xE0 l'intention de l'administrateur.\nIls ne constituent jamais un revenu et ne seront jamais consid\xE9r\xE9s comme tels.",
          donationsCta: "Soutenir le mat\xE9riel",
          donationsLink: "Lire la clause de dons",
          statusKicker: "En direct",
          statusTitle: "L'infrastructure en bref",
          statusText: "La t\xE9l\xE9m\xE9trie des n\u0153uds est agr\xE9g\xE9e c\xF4t\xE9 serveur et actualis\xE9e toutes les 20 secondes.",
          statusCta: "Ouvrir le tableau de bord"
        },
        status: {
          kicker: "Supervision en direct",
          title: "Statut de l'infrastructure",
          subtitle: "Vue publique des machines h\xE9bergeant vos services, et des noeuds de s\xE9curit\xE9 interm\xE9diaires.",
          nodesLabel: "Noeuds",
          nodesCount: "{online}/{total} en ligne",
          monitorsLabel: "Moniteurs",
          monitorsCount: "{up}/{total} actifs",
          monitorsHeading: "Points r\xE9seau surveill\xE9s",
          updatedLabel: "Actualis\xE9",
          refresh: "Actualiser ({seconds}s)",
          refreshing: "Actualisation\u2026",
          loadingTitle: "Chargement des donn\xE9es en direct\u2026",
          loadingText: "Contact des superviseurs \u2014 le tableau de bord se remplit d\xE8s qu'ils r\xE9pondent.",
          slowLoadTitle: "Toujours en attente des superviseurs\u2026",
          slowLoadText: "Beszel peut mettre du temps \xE0 r\xE9pondre (authentification). Les donn\xE9es appara\xEEtront ici automatiquement.",
          refreshFailed: "Actualisation \xE9chou\xE9e \u2014 affichage des derni\xE8res donn\xE9es re\xE7ues.",
          nodesHeading: "Noeuds supervis\xE9s",
          unavailableTitle: "T\xE9l\xE9m\xE9trie indisponible",
          unavailableText: "Impossible de joindre les superviseurs pour l'instant. V\xE9rifiez le r\xE9seau et r\xE9essayez dans un instant.",
          lastReceived: "Derni\xE8re donn\xE9e re\xE7ue {when}",
          costNote: 'Base de co\xFBt et contributions sont document\xE9es dans les <a href="/legal" class="text-iris hover:underline">mentions l\xE9gales</a>.',
          cpu: "CPU",
          memory: "M\xE9moire",
          disk: "Disque",
          updated: "Mise \xE0 jour",
          specsHeading: "Sp\xE9cifications mat\xE9rielles",
          cpuModel: "Mod\xE8le CPU",
          cpuCores: "C\u0153urs CPU",
          cores: " c\u0153urs",
          threads: " threads",
          unknown: "Inconnu",
          upFor: "Actif depuis {duration}",
          lastIncident: "Dernier incident : {date} ({duration})"
        },
        services: {
          kicker: "Prestations",
          title: "Services",
          subtitle: "Ce qui peut \xEAtre propos\xE9 sur cette infrastructure. La disponibilit\xE9 est best effort et soumise aux conditions de service. Le prix est automatiquement calcul\xE9 en fonction des revenus (nombre de membres) et des d\xE9penses (\xE9lectricit\xE9, abonnements...) et prend en compte votre candidature.",
          filterByCategory: "Filtrer par cat\xE9gorie",
          filterAll: "Tout",
          exampleBadge: "EXEMPLE \u2014 remplacez par votre propre service",
          exampleName: "Exemple : serveur de jeu administr\xE9",
          exampleTagline: "Un mod\xE8le pr\xEAt \xE0 copier pour vos propres services",
          exampleDescription: "D\xE9crivez ici le service : ce qu'il est, \xE0 qui il s'adresse, comment il fonctionne et ses limites. Dupliquez cette carte, modifiez les champs, et vous avez un nouveau service.",
          featuresTitle: "Inclus",
          exampleFeatures: [
            "Cr\xE9neau d\xE9di\xE9 sur un n\u0153ud partag\xE9, sauv\xE9gard\xE9 chaque semaine",
            "Configuration et mises \xE0 jour prises en charge",
            "Panneau d'acc\xE8s avec m\xE9triques en direct",
            "Support best effort par courriel"
          ],
          examplepriceCents: "d\xE8s {priceNode}/mois \u2014 part au prix co\xFBtant",
          examplepriceCentsNote: "Choisissez votre propre mod\xE8le tarifaire ou laissez \xAB sur demande \xBB.",
          contactCta: "Int\xE9ress\xE9 ? Contactez {email}"
        },
        legal: {
          kicker: "Informations r\xE9glementaires",
          title: "Mentions l\xE9gales",
          updated: "Derni\xE8re mise \xE0 jour : {date}",
          sections: [
            {
              h: "1. \xC9diteur du site",
              p: [
                "Le pr\xE9sent site est \xE9dit\xE9 \xE0 titre <strong>individuel et non commercial</strong> par l'op\xE9rateur de l'infrastructure (ci-apr\xE8s \xAB l'\xC9diteur \xBB), personne physique agissant en dehors de toute activit\xE9 commerciale.",
                "Conform\xE9ment \xE0 l'<strong>article R. 123-232 du Code de commerce</strong>, l'\xC9diteur b\xE9n\xE9ficie du <strong>statut non diffusible</strong> : son adresse personnelle n'est donc pas publi\xE9e sur ce site ni dans les registres publics. Toute demande officielle peut \xEAtre adress\xE9e \xE0 l'\xC9diteur, dont l'identit\xE9 est connue des autorit\xE9s comp\xE9tentes.",
                'Contact technique supervis\xE9 : <a href="mailto:{email}">{email}</a> \u2014 r\xE9ponse sous 72 heures en principe.'
              ]
            },
            {
              h: "2. H\xE9bergement",
              p: ["Les services sont h\xE9berg\xE9s sur des machines exploit\xE9es directement par l'\xC9diteur (bare metal, situ\xE9es en France), compl\xE9t\xE9es par un VPS \xAB bastion \xBB assurant l'entr\xE9e par tunnels chiffr\xE9s (Pangolin / reverse proxy). Les fournisseurs tiers du VPS et du nom de domaine sont des prestataires d'h\xE9bergement et de communication \xE9lectronique au sens de la LCEN."]
            },
            {
              h: "3. Partage des frais \u2014 remboursement au franc le franc",
              p: [
                "Ce site est le portail public d'une <strong>convention de partage de frais</strong> entre l'\xC9diteur et les personnes h\xE9berg\xE9es. Les contributions mensuelles des n\u0153uds standard couvrent <strong>strictement une quote-part des d\xE9penses r\xE9elles</strong> de l'infrastructure, et rien d'autre :",
                "<ul><li><strong>\xC9lectricit\xE9</strong> \u2014 consommation moyenne constat\xE9e d'environ {watts} W par n\u0153ud standard, soit <strong>\u2248 {electricity}/mois</strong> au tarif de {priceCents}/kWh ({watts} W \xD7 24 h \xD7 30 j \xD7 {priceCents}/kWh).</li><li><strong>VPS bastion &amp; tunnels</strong> \u2014 facture mensuelle du serveur virtuel d'entr\xE9e et des services de tunneling, r\xE9partie au prorata.</li><li><strong>Nom de domaine &amp; services associ\xE9s</strong> \u2014 frais annuels de renouvellement, proratis\xE9s.</li></ul>",
                "<strong>Aucune marge commerciale ni profit n'est appliqu\xE9.</strong> Les \xE9ventuels arrondis servent uniquement \xE0 absorber les micro-fluctuations tarifaires. En cas de hausse structurelle des co\xFBts r\xE9els (\xE9lectricit\xE9, VPS), la r\xE9vision des contributions est annonc\xE9e avec un pr\xE9avis raisonnable et document\xE9e ici. Tout exc\xE9dent est soit d\xE9duit au cycle suivant, soit r\xE9investi dans le mat\xE9riel, et ne constitue jamais une r\xE9mun\xE9ration."
              ]
            },
            {
              h: "4. Dons",
              p: ["Des dons volontaires peuvent \xEAtre propos\xE9s. Ils sont <strong>100 % optionnels et non compulsifs</strong> : aucun service, aucune capacit\xE9, aucun privil\xE8ge ni palier n'est attach\xE9 \xE0 un don, et le fait de ne pas donner ne d\xE9grade jamais votre service ni n'entra\xEEne votre exclusion.", "Les dons sont exclusivement r\xE9serv\xE9s \xE0 une <strong>coussin de s\xE9curit\xE9 mat\xE9rielle d'urgence</strong> (remplacement de disque, alimentation, panne impr\xE9vue) ou <strong>r\xE9investis</strong> dans l'infrastructure au profit de tous les participants. Ils ne constituent en aucun cas un revenu."]
            },
            {
              h: "5. Propri\xE9t\xE9 intellectuelle",
              p: ["Le contenu de ce site (textes, charte, code) est mis \xE0 disposition selon les termes applicables au projet. Les logiciels tiers utilis\xE9s (Beszel, Pangolin, SvelteKit, etc.) restent soumis \xE0 leurs propres licences."]
            },
            {
              h: "6. Donn\xE9es personnelles",
              p: ["Ce site ne comporte aucun compte utilisateur, aucun tracker publicitaire et aucun cookie de mesure d'audience tierce. Seules des donn\xE9es techniques strictement n\xE9cessaires au fonctionnement (journaux de connexion s\xE9curis\xE9s) sont trait\xE9es, conform\xE9ment \xE0 la loi n\xB0 78-17 dite \xAB Informatique et Libert\xE9s \xBB et au RGPD. Les journaux sont conserv\xE9s pour la dur\xE9e n\xE9cessaire \xE0 la s\xE9curit\xE9 du service et ne sont communiqu\xE9s qu'en cas d'obligation l\xE9gale."]
            },
            {
              h: "7. Droit applicable",
              p: [`Les pr\xE9sentes mentions sont r\xE9gies par le droit fran\xE7ais. Voir \xE9galement les <a href="/tos">conditions g\xE9n\xE9rales d'utilisation et la politique d'usage acceptable</a>.`]
            }
          ]
        },
        tos: {
          kicker: "Contrat d'utilisation",
          title: "Conditions g\xE9n\xE9rales d'utilisation (CGU) & usage acceptable",
          updated: "Derni\xE8re mise \xE0 jour : {date}",
          sections: [
            {
              h: "1. Objet & nature du service",
              p: [`Le service propose un h\xE9bergement amical de machines virtuelles ou de services, au sein d'une infrastructure personnelle fonctionnant selon le principe du <strong>remboursement de frais au franc le franc</strong> (voir les <a href="/legal">mentions l\xE9gales</a>). Il ne s'agit ni d'une offre commerciale, ni d'un service professionnel.`]
            },
            {
              h: "2. Obligation de moyens \u2014 aucun SLA",
              p: ["Le service est fourni \xAB en l'\xE9tat \xBB et sous forme <strong>best effort</strong>, dans le cadre d'une <strong>obligation de moyens</strong>. Aucune disponibilit\xE9, aucun d\xE9bit, aucune latence et aucun d\xE9lai de r\xE9tablissement ne sont garantis. En particulier :", "<ul><li>aucun engagement de taux de disponibilit\xE9 (99,9 % ou autre) n'est conclu ;</li><li>des interruptions peuvent survenir sans pr\xE9avis : maintenance, panne mat\xE9rielle, coupure r\xE9seau ou \xE9lectricit\xE9, incident de s\xE9curit\xE9 ;</li><li>les t\xE9l\xE9m\xE9tries affich\xE9es sur ce portail sont fournies \xE0 titre informatif et ne constituent pas un engagement contractuel.</li></ul>"]
            },
            {
              h: "3. Sauvegardes \u2014 responsabilit\xE9 de l\u2019utilisateur",
              p: ["<strong>L'utilisateur reste seul responsable de la conservation d'une copie de ses donn\xE9es hors de l'infrastructure</strong> (backup off-site r\xE9gulier et test\xE9). \xC0 d\xE9faut, une perte d\xE9finitive peut intervenir \xE0 tout moment, notamment en cas de d\xE9faillance mat\xE9rielle.", "L'\xC9diteur peut supprimer toute donn\xE9e jug\xE9e abusive en volume, non conforme aux pr\xE9sentes CGU, ou laiss\xE9e sans activit\xE9, sans pr\xE9avis ni indemnit\xE9."]
            },
            {
              h: "4. Exclusion de responsabilit\xE9",
              p: [
                "Dans les limites autoris\xE9es par la loi, l'\xC9diteur d\xE9cline toute responsabilit\xE9 pour :",
                "<ul><li>la panne, la d\xE9gradation ou le remplacement du mat\xE9riel h\xE9berg\xE9 ;</li><li>la corruption, l'alt\xE9ration ou la perte totale ou partielle des donn\xE9es ;</li><li>les interruptions de service, quels qu'en soient la dur\xE9e ou la cause ;</li><li>les dommages indirects, pertes de chiffre d'affaires ou pr\xE9judices subis du fait du service.</li></ul>",
                "La responsabilit\xE9 totale de l'\xC9diteur, le cas \xE9ch\xE9ant, ne saurait exc\xE9der le montant effectivement per\xE7u au titre du partage de frais durant le mois civil consid\xE9r\xE9."
              ]
            },
            {
              h: "5. Politique d'usage acceptable (AUP)",
              p: ["L'acc\xE8s \xE0 l'infrastructure est strictement conditionn\xE9 au respect de la politique d'usage acceptable. Sont notamment <strong>interdits</strong> :", "<ul><li>tout <strong>usage illicite</strong> ou h\xE9bergement de contenus contraires \xE0 la loi fran\xE7aise (contenus p\xE9dopornographiques, incitation \xE0 la haine, contrefa\xE7on, escroquerie, etc.) ;</li><li>les <strong>attaques de type DDoS</strong>, le scan de ports, l'intrusion, le crackage ou toute technique visant un syst\xE8me tiers non autoris\xE9 \u2014 y compris depuis l'int\xE9rieur de l'infrastructure ;</li><li>la cr\xE9ation, la diffusion ou le stockage de <strong>malwares</strong>, ransomwares, botnets ou outils d'attaque ;</li><li>le <strong>torrent / P2P</strong> et tout partage de contenus prot\xE9g\xE9s par le droit d'auteur ;</li><li>le <strong>spam</strong> de messagerie ou tout envoi massif non sollicit\xE9 ;</li><li>la surcharge durable des ressources partag\xE9es (CPU, m\xE9moire, bande passante, inodes) au d\xE9triment des autres participants ;</li><li>toute activit\xE9 passible de poursuites ou portant atteinte \xE0 la s\xE9curit\xE9 du r\xE9seau.</li></ul>"]
            },
            {
              h: "6. Sanctions & conformit\xE9 LCEN",
              p: ["Toute violation de la AUP entra\xEEne de plein droit la <strong>suspension imm\xE9diate</strong> puis, le cas \xE9ch\xE9ant, la <strong>r\xE9siliation d\xE9finitive</strong> du service, sans pr\xE9avis ni remboursement \u2014 les sommes per\xE7ues couvrant des frais d\xE9j\xE0 engag\xE9s.", "Conform\xE9ment \xE0 la <strong>loi n\xB0 2004-575 du 21 juin 2004 pour la confiance dans l'\xE9conomie num\xE9rique (LCEN), et notamment son article 6</strong>, l'\xC9diteur conserve les journaux de connexion n\xE9cessaires \xE0 la constatation d'infractions et les communique aux autorit\xE9s judiciaires ou de police comp\xE9tentes sur r\xE9quisition r\xE9guli\xE8re. Aucun avertissement pr\xE9alable n'est d\xFB en cas d'infraction caract\xE9ris\xE9e."]
            },
            {
              h: "7. Modification des CGU",
              p: ["L'\xC9diteur peut modifier les pr\xE9sentes CGU \xE0 tout moment pour des raisons l\xE9gales, de s\xE9curit\xE9 ou d'\xE9volution du service. La version en vigueur est celle publi\xE9e sur cette page ; toute continuation d'usage apr\xE8s modification vaut acceptation."]
            },
            {
              h: "8. Droit applicable & litiges",
              p: ["Les pr\xE9sentes CGU sont r\xE9gies par le droit fran\xE7ais. En cas de litige, les parties s'engagent \xE0 rechercher une r\xE9solution amiable avant toute action judiciaire. \xC0 d\xE9faut, les tribunaux fran\xE7ais seront seuls comp\xE9tents, dans le respect des r\xE8gles de comp\xE9tence imp\xE9ratives applicables aux consommateurs."]
            }
          ]
        },
        error: {
          notFound: "Page introuvable",
          generic: "Une erreur est survenue",
          fallback: "La ressource demand\xE9e est indisponible."
        }
      }
    };
    lang = "en";
    __name(getLang, "getLang");
    __name(currentLocale, "currentLocale");
    __name(t, "t");
  }
});

// .svelte-kit/output/server/entries/pages/_layout.svelte.js
var layout_svelte_exports = {};
__export(layout_svelte_exports, {
  default: () => _layout
});
function Dropdown($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { label, items } = $$props;
    $$renderer2.push(`<div class="relative"><button type="button"${attr_class(`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm transition-colors text-dim hover:bg-panel-2 hover:text-slate-200`)} aria-haspopup="menu"${attr("aria-expanded", false)}>${escape_html(label)} <svg${attr_class(`h-3 w-3 transition-transform `)} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round"></path></svg></button> `);
    $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--></div>`);
  });
}
function Header($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const links = [
      {
        href: "/",
        labelKey: "nav.home"
      },
      {
        href: "/status",
        labelKey: "nav.status"
      },
      {
        href: "/services",
        labelKey: "nav.services"
      }
    ];
    let path2 = derived(() => page.url.pathname);
    $$renderer2.push(`<header class="sticky top-0 z-40 border-b border-edge/70 bg-abyss/80 backdrop-blur-md"><div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6"><a href="/" class="group flex items-center gap-3"${attr("aria-label", `${stringify3(SITE.name)} \u2014 home`)}><img src="/favicon.png" alt="Beryllium" class="w-10 h-10 object-contain"/> <span class="flex flex-col leading-tight"><span class="font-mono text-sm font-semibold tracking-[0.22em] text-slate-100">${escape_html(SITE.name.toUpperCase())}</span> <span class="hidden text-[0.68rem] text-dim sm:block">${escape_html(SITE.domain)}</span></span></a> <nav class="flex items-center gap-1 sm:gap-2"><!--[-->`);
    const each_array = ensure_array_like(links);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      $$renderer2.push(`<a${attr("href", link.href)}${attr_class(`rounded-full px-3 py-1.5 text-sm transition-colors ${path2() === link.href ? "bg-iris/10 text-iris" : "text-dim hover:bg-panel-2 hover:text-slate-200"}`)}${attr("aria-current", path2() === link.href ? "page" : void 0)}>${escape_html(t(link.labelKey))}</a>`);
    }
    $$renderer2.push(`<!--]--> `);
    Dropdown($$renderer2, {
      label: t("nav.panels"),
      items: PANELS
    });
    $$renderer2.push(`<!----> <button type="button"${attr("aria-label", t("nav.switchTo"))}${attr("title", t("nav.switchTo"))} class="flex items-center gap-1.5 rounded-full border border-edge bg-panel-2 px-3 py-1.5 font-mono text-sm text-slate-300 transition-colors hover:border-iris/40 hover:text-iris"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"></path></svg> ${escape_html(getLang().toUpperCase())}</button> <a href="https://discord.com/invite/hmvWhxMnE" target="_blank" rel="noopener noreferrer"${attr_class(`rounded-full px-3 py-1.5 text-sm transition-colors ${path2() === "https://discord.com/invite/hmvWhxMnE" ? "bg-iris/10 text-iris" : "text-dim hover:bg-panel-2 hover:text-slate-200"}`)}${attr("aria-current", path2() === "https://discord.com/invite/hmvWhxMnE" ? "page" : void 0)}><svg class="w-5 h-5 fill-current" viewBox="0 0 127.14 96.36" xmlns="http://www.w3.org/2000/svg"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.15c2.62-27.29-4.52-51.2-19.49-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5.18-12.72,11.45-12.72S53.9,46,53.88,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5.18-12.72,11.45-12.72S96.14,46,96.12,53,91,65.69,84.69,65.69Z"></path></svg></a> <a href="https://matrix.to/#/@agentflemme:matrix.cestpaspete.ovh" target="_blank" rel="noopener noreferrer"${attr_class(`rounded-full px-3 py-1.5 text-sm transition-colors ${path2() === "https://matrix.to/#/@agentflemme:matrix.cestpaspete.ovh" ? "bg-iris/10 text-iris" : "text-dim hover:bg-panel-2 hover:text-slate-200"}`)}${attr("aria-current", path2() === "https://matrix.to/#/@agentflemme:matrix.cestpaspete.ovh" ? "page" : void 0)}><svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M.632.55v22.9H2.28V24H0V0h2.28v.55zm7.043 7.26v1.157h.033c.309-.443.683-.784 1.117-1.024.433-.245.936-.365 1.5-.365.54 0 1.033.107 1.481.314.448.208.785.582 1.02 1.108.254-.374.6-.706 1.034-.992.434-.287.95-.43 1.546-.43.453 0 .872.056 1.26.167.388.11.716.286.993.53.276.245.489.559.646.951.152.392.23.863.23 1.417v5.728h-2.349V11.52c0-.286-.01-.559-.032-.812a1.755 1.755 0 0 0-.18-.66 1.106 1.106 0 0 0-.438-.448c-.194-.11-.457-.166-.785-.166-.332 0-.6.064-.803.189a1.38 1.38 0 0 0-.48.499 1.946 1.946 0 0 0-.231.696 5.56 5.56 0 0 0-.06.785v4.768h-2.35v-4.8c0-.254-.004-.503-.018-.752a2.074 2.074 0 0 0-.143-.688 1.052 1.052 0 0 0-.415-.503c-.194-.125-.476-.19-.854-.19-.111 0-.259.024-.439.074-.18.051-.36.143-.53.282-.171.138-.319.337-.439.595-.12.259-.18.6-.18 1.02v4.966H5.46V7.81zm15.693 15.64V.55H21.72V0H24v24h-2.28v-.55z"></path></svg></a></nav></div></header>`);
  });
}
function Footer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    function fill(str) {
      return str.replaceAll("{watts}", String(NODES.nodePowerWatts)).replaceAll("{priceNode}", monthlyNodeElectricityEuros().toLocaleString(currentLocale(), {
        style: "currency",
        currency: "EUR"
      })).replaceAll("{year}", String(year)).replaceAll("{name}", SITE.name);
    }
    __name(fill, "fill");
    $$renderer2.push(`<footer class="mt-16 border-t border-edge/70 bg-panel/40"><div class="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3"><div><p class="font-mono text-sm font-semibold tracking-[0.22em] text-slate-100">${escape_html(SITE.name.toUpperCase())}</p> <p class="mt-3 max-w-xs text-sm leading-relaxed text-dim">${escape_html(fill(t("footer.tagline")))}</p></div> <div><p class="label-caps">${escape_html(t("footer.legalTitle"))}</p> <ul class="mt-3 space-y-2 text-sm"><li><a class="text-slate-300 hover:text-iris" href="/legal">${escape_html(t("footer.legal"))}</a></li> <li><a class="text-slate-300 hover:text-iris" href="/tos">${escape_html(t("footer.tos"))}</a></li></ul></div> <div><p class="label-caps">${escape_html(t("footer.contactTitle"))}</p> <a class="mt-3 inline-block font-mono text-sm text-iris hover:underline"${attr("href", `mailto:${stringify3(SITE.contactEmail)}`)}>${escape_html(SITE.contactEmail)}</a> <p class="mt-3 text-xs leading-relaxed text-dim">${escape_html(fill(t("footer.monitored")))}</p></div></div> <div class="border-t border-edge/60"><div class="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 text-xs text-dim sm:flex-row sm:items-center sm:justify-between sm:px-6"><span>${escape_html(fill(t("footer.nonDiffusible")))}</span> <span class="font-mono">${escape_html(t("footer.bestEffort"))}</span></div></div></footer>`);
  });
}
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    $$renderer2.push(`<div class="flex min-h-screen flex-col">`);
    Header($$renderer2, {});
    $$renderer2.push(`<!----> <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6"><!---->`);
    $$renderer2.push(`<div class="page-enter">`);
    children($$renderer2);
    $$renderer2.push(`<!----></div>`);
    $$renderer2.push(`<!----></main> `);
    Footer($$renderer2, {});
    $$renderer2.push(`<!----></div>`);
  });
}
var init_layout_svelte = __esm({
  ".svelte-kit/output/server/entries/pages/_layout.svelte.js"() {
    init_server22();
    init_index_server();
    init_state();
    init_config2();
    init_index_svelte();
    __name(Dropdown, "Dropdown");
    __name(Header, "Header");
    __name(Footer, "Footer");
    __name(_layout, "_layout");
  }
});

// .svelte-kit/output/server/nodes/0.js
var __exports = {};
__export(__exports, {
  component: () => component,
  fonts: () => fonts,
  imports: () => imports,
  index: () => index,
  stylesheets: () => stylesheets
});
var index, component_cache, component, imports, stylesheets, fonts;
var init__ = __esm({
  ".svelte-kit/output/server/nodes/0.js"() {
    index = 0;
    component = /* @__PURE__ */ __name(async () => component_cache ??= (await Promise.resolve().then(() => (init_layout_svelte(), layout_svelte_exports))).default, "component");
    imports = ["_app/immutable/nodes/0.BQyFy4TK.js", "_app/immutable/chunks/Cfr-_wjY.js", "_app/immutable/chunks/CR_Ubrpa.js", "_app/immutable/entry/payload.DSmR2FwN.js", "_app/immutable/chunks/DE1EEcFe.js", "_app/immutable/chunks/BUyBx1T_.js", "_app/immutable/chunks/BXq5104r.js", "_app/immutable/chunks/DCz6UJ3j.js"];
    stylesheets = ["_app/immutable/assets/0.DLFGfDIH.css"];
    fonts = [];
  }
});

// .svelte-kit/output/server/entries/pages/_error.svelte.js
var error_svelte_exports = {};
__export(error_svelte_exports, {
  default: () => _error
});
function _error($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    $$renderer2.push(`<div class="panel mx-auto max-w-lg p-10 text-center"><p class="font-mono text-5xl font-bold text-iris">${escape_html(page.status)}</p> <h1 class="mt-4 text-xl font-semibold text-slate-100">${escape_html(page.status === 404 ? t("error.notFound") : t("error.generic"))}</h1> <p class="mt-2 text-sm text-dim">${escape_html(page.error?.message ?? t("error.fallback"))}</p> <a href="/" class="mt-6 inline-block rounded-full border border-iris/40 bg-iris/10 px-5 py-2 text-sm text-iris transition-colors hover:bg-iris/20">${escape_html(t("common.backHome"))}</a></div>`);
  });
}
var init_error_svelte = __esm({
  ".svelte-kit/output/server/entries/pages/_error.svelte.js"() {
    init_server22();
    init_state();
    init_index_svelte();
    __name(_error, "_error");
  }
});

// .svelte-kit/output/server/nodes/1.js
var __exports2 = {};
__export(__exports2, {
  component: () => component2,
  fonts: () => fonts2,
  imports: () => imports2,
  index: () => index2,
  stylesheets: () => stylesheets2
});
var index2, component_cache2, component2, imports2, stylesheets2, fonts2;
var init__2 = __esm({
  ".svelte-kit/output/server/nodes/1.js"() {
    index2 = 1;
    component2 = /* @__PURE__ */ __name(async () => component_cache2 ??= (await Promise.resolve().then(() => (init_error_svelte(), error_svelte_exports))).default, "component");
    imports2 = ["_app/immutable/nodes/1.DpPP2EFP.js", "_app/immutable/chunks/Cfr-_wjY.js", "_app/immutable/chunks/CR_Ubrpa.js", "_app/immutable/entry/payload.DSmR2FwN.js", "_app/immutable/chunks/DE1EEcFe.js", "_app/immutable/chunks/BXq5104r.js", "_app/immutable/chunks/DCz6UJ3j.js"];
    stylesheets2 = [];
    fonts2 = [];
  }
});

// .svelte-kit/output/server/entries/pages/status/_page.js
var page_exports = {};
__export(page_exports, {
  prerender: () => prerender
});
var prerender;
var init_page = __esm({
  ".svelte-kit/output/server/entries/pages/status/_page.js"() {
    prerender = false;
  }
});

// .svelte-kit/output/server/entries/pages/status/_page.svelte.js
var page_svelte_exports = {};
__export(page_svelte_exports, {
  default: () => _page
});
function StatusBadge($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { status = "unknown", size = "sm" } = $$props;
    const STYLES = {
      online: {
        key: "common.online",
        cls: "border-signal/40 bg-signal/10 text-signal",
        dot: "bg-signal"
      },
      active: {
        key: "common.active",
        cls: "border-signal/40 bg-signal/10 text-signal",
        dot: "bg-signal"
      },
      offline: {
        key: "common.offline",
        cls: "border-alert/40 bg-alert/10 text-alert",
        dot: "bg-alert"
      },
      inactive: {
        key: "common.inactive",
        cls: "border-alert/40 bg-alert/10 text-alert",
        dot: "bg-alert"
      },
      unknown: {
        key: "common.unknown",
        cls: "border-edge bg-panel-2 text-dim",
        dot: "bg-dim"
      }
    };
    let style = derived(() => STYLES[status] ?? STYLES.unknown);
    let pulse = derived(() => status === "online" || status === "active");
    $$renderer2.push(`<span${attr_class(`inline-flex items-center gap-1.5 rounded-full border px-2.5 ${stringify3(style().cls)} ${size === "md" ? "text-xs" : "text-[0.68rem]"} font-medium`)}><span class="relative flex h-1.5 w-1.5">`);
    if (pulse()) $$renderer2.push(`<!--[0--><span${attr_class(`absolute inline-flex h-full w-full animate-ping rounded-full ${stringify3(style().dot)} opacity-60`)}></span>`);
    else $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--> <span${attr_class(`relative inline-flex h-1.5 w-1.5 rounded-full ${stringify3(style().dot)}`)}></span></span> ${escape_html(t(style().key))}</span>`);
  });
}
function formatRelative(iso) {
  if (!iso) return "\u2014";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "\u2014";
  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1e3);
  const rtf = new Intl.RelativeTimeFormat(currentLocale(), { numeric: "auto" });
  for (const [unit, seconds] of RELATIVE_UNITS) if (Math.abs(diffSeconds) >= seconds) return rtf.format(Math.round(diffSeconds / seconds), unit);
  return currentLocale().startsWith("fr") ? "\xE0 l'instant" : "just now";
}
function formatClock(iso) {
  if (!iso) return "\u2014";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "\u2014";
  return date.toLocaleTimeString(currentLocale(), {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}
function formatPercent(value) {
  if (value === null || value === void 0 || !Number.isFinite(Number(value))) return "\u2014";
  return `${Number(value).toLocaleString(currentLocale(), { maximumFractionDigits: 1 })} %`;
}
function NodeCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { node } = $$props;
    const TONES = {
      iris: "bg-iris",
      signal: "bg-signal",
      warn: "bg-warn"
    };
    let metrics = derived(() => [
      {
        key: "cpu",
        label: t("status.cpu"),
        value: node.cpu,
        tone: TONES.iris
      },
      {
        key: "memory",
        label: t("status.memory"),
        value: node.memory,
        tone: TONES.signal
      },
      {
        key: "disk",
        label: t("status.disk"),
        value: node.disk,
        tone: TONES.warn
      }
    ]);
    let specs = derived(() => [node.cpuModel ? {
      key: "cpuModel",
      label: t("status.cpuModel"),
      value: node.cpuModel
    } : null, node.cpuCores != null ? {
      key: "cpuCores",
      label: t("status.cpuCores"),
      value: node.cpuCores,
      unit: node.cpuThreads != null ? ` / ${node.cpuThreads} ${t("status.threads")}` : ` ${t("status.cores")}`
    } : null].filter(Boolean));
    $$renderer2.push(`<article class="panel lift p-5 hover:border-iris/40"><header class="flex items-start justify-between gap-3"><div class="min-w-0"><h3 class="truncate text-base font-semibold text-slate-100"${attr("title", node.name)}>${escape_html(node.name)}</h3> <p class="label-caps mt-1">${escape_html(node.type)}</p></div> `);
    StatusBadge($$renderer2, { status: node.status });
    $$renderer2.push(`<!----></header> <dl class="mt-5 space-y-3.5"><!--[-->`);
    const each_array = ensure_array_like(metrics());
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let metric = each_array[$$index];
      $$renderer2.push(`<div><div class="mb-1.5 flex items-baseline justify-between"><dt class="label-caps">${escape_html(metric.label)}</dt> <dd class="font-mono text-sm text-slate-200">${escape_html(formatPercent(metric.value))}</dd></div> <div class="h-1.5 w-full overflow-hidden rounded-full bg-edge/70"><div${attr_class(`h-full rounded-full ${stringify3(metric.tone)} transition-[width] duration-700 ease-out`)}${attr_style(`width: ${stringify3(Math.min(Math.max(node.status === "online" ? metric.value ?? 0 : 0, 0), 100))}%`)}></div></div></div>`);
    }
    $$renderer2.push(`<!--]--></dl> `);
    if (specs().length > 0) {
      $$renderer2.push(`<!--[0--><div class="mt-5 pt-4 border-t border-edge/60"><h4 class="label-caps mb-3">${escape_html(t("status.specsHeading"))}</h4> <dl class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm"><!--[-->`);
      const each_array_1 = ensure_array_like(specs());
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let spec = each_array_1[$$index_1];
        $$renderer2.push(`<div class="flex flex-col"><dt class="label-caps text-xs text-dim">${escape_html(spec.label)}</dt> <dd class="font-mono text-slate-200">${escape_html(spec.value)}${escape_html(spec.unit ?? "")}</dd></div>`);
      }
      $$renderer2.push(`<!--]--></dl></div>`);
    } else $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--> <footer class="mt-5 flex items-center justify-between border-t border-edge/60 pt-3"><span class="label-caps">${escape_html(t("status.updated"))}</span> <span class="font-mono text-xs text-dim">${escape_html(formatRelative(node.updated))}</span></footer></article>`);
  });
}
function UptimeGraph($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { monitor } = $$props;
    function formatDuration(sec) {
      if (sec == null || sec < 0) return null;
      const d = Math.floor(sec / 86400);
      const h = Math.floor(sec % 86400 / 3600);
      const m = Math.floor(sec % 3600 / 60);
      if (d > 0) return `${d}d ${h}h`;
      if (h > 0) return `${h}h ${m}m`;
      return `${m}m`;
    }
    __name(formatDuration, "formatDuration");
    let upForDisplay = derived(() => monitor.status === "online" && monitor.currentStateDuration != null ? formatDuration(monitor.currentStateDuration) : null);
    let lastIncidentDisplay = derived(() => monitor.lastIncident?.startedAt ? new Date(monitor.lastIncident.startedAt).toLocaleDateString(void 0, {
      month: "short",
      day: "numeric"
    }) : null);
    let lastIncidentDuration = derived(() => monitor.lastIncident?.duration != null ? formatDuration(monitor.lastIncident.duration) : null);
    $$renderer2.push(`<div class="flex flex-col items-end gap-0.5 text-right">`);
    if (upForDisplay()) $$renderer2.push(`<!--[0--><span class="font-mono text-xs text-signal">${escape_html(t("status.upFor").replace("{duration}", upForDisplay()))}</span>`);
    else $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--> `);
    if (lastIncidentDisplay()) $$renderer2.push(`<!--[0--><span class="label-caps text-[10px] text-dim">${escape_html(t("status.lastIncident").replace("{date}", lastIncidentDisplay()).replace("{duration}", lastIncidentDuration() ?? "\u2014"))}</span>`);
    else $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--></div>`);
  });
}
function StatusSkeleton($$renderer) {
  $$renderer.push(`<div class="space-y-10" aria-hidden="true"><div><div class="skeleton mb-4 h-3 w-52 rounded"></div> <div class="panel mb-10 divide-y divide-edge/60"><!--[-->`);
  const each_array = ensure_array_like(
    /**
    * Placeholder chrome for the status dashboard: mirrors the monitor list and
    * node-card grid so the layout does not jump when /api/status data lands.
    * Rendered immediately while the (potentially slow) telemetry fetch runs.
    */
    [
      0,
      1,
      2
    ]
  );
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    each_array[$$index];
    $$renderer.push(`<div class="flex items-center justify-between gap-4 px-5 py-3.5"><div class="flex min-w-0 items-center gap-3"><div class="skeleton h-4 w-4 shrink-0 rounded-full"></div> <div class="min-w-0 space-y-2"><div class="skeleton h-3 w-36 rounded"></div> <div class="skeleton h-2 w-20 rounded"></div></div></div> <div class="flex items-center gap-4"><div class="skeleton h-3 w-24 rounded"></div> <div class="skeleton h-5 w-16 rounded-full"></div></div></div>`);
  }
  $$renderer.push(`<!--]--></div></div> <div><div class="skeleton mb-4 h-3 w-44 rounded"></div> <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
  const each_array_1 = ensure_array_like([
    0,
    1,
    2
  ]);
  for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
    each_array_1[$$index_2];
    $$renderer.push(`<div class="panel p-5"><div class="flex items-start justify-between gap-3"><div class="min-w-0 flex-1 space-y-2"><div class="skeleton h-4 w-32 rounded"></div> <div class="skeleton h-2.5 w-24 rounded"></div></div> <div class="skeleton h-5 w-16 rounded-full"></div></div> <div class="mt-5 space-y-3.5"><!--[-->`);
    const each_array_2 = ensure_array_like([
      0,
      1,
      2
    ]);
    for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
      each_array_2[$$index_1];
      $$renderer.push(`<div><div class="mb-1.5 flex items-baseline justify-between"><div class="skeleton h-2.5 w-14 rounded"></div> <div class="skeleton h-3 w-10 rounded"></div></div> <div class="skeleton h-1.5 w-full rounded-full"></div></div>`);
    }
    $$renderer.push(`<!--]--></div> <div class="mt-5 border-t border-edge/60 pt-4"><div class="skeleton mb-3 h-2.5 w-32 rounded"></div> <div class="grid grid-cols-2 gap-x-4 gap-y-2"><div class="skeleton h-3 w-full rounded"></div> <div class="skeleton h-3 w-3/4 rounded"></div></div></div> <div class="mt-5 flex items-center justify-between border-t border-edge/60 pt-3"><div class="skeleton h-2.5 w-20 rounded"></div> <div class="skeleton h-2.5 w-16 rounded"></div></div></div>`);
  }
  $$renderer.push(`<!--]--></div></div></div>`);
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let refreshing = false;
    let nextRefreshIn = 20;
    let loading = derived(() => true);
    let nodes = derived(() => []);
    let monitors = derived(() => []);
    let errors = derived(() => Object.entries({}));
    let onlineCount = derived(() => nodes().filter((n) => n.status === "online").length);
    let upCount = derived(() => monitors().filter((m) => m.status === "online").length);
    head("1xd49a3", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(t("status.title"))} \u2014 ${escape_html(SITE.name)}</title>`);
      });
      $$renderer3.push(`<meta name="description"${attr("content", t("status.subtitle"))}/>`);
    });
    $$renderer2.push(`<section class="mb-10"><p class="label-caps">${escape_html(t("status.kicker"))}</p> <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">${escape_html(t("status.title"))}</h1> <p class="mt-3 max-w-2xl text-sm leading-relaxed text-dim">${escape_html(t("status.subtitle"))}</p></section> <section class="panel mb-8 flex flex-wrap items-center justify-between gap-4 p-4"><div class="flex flex-wrap items-center gap-x-6 gap-y-2"><div class="flex items-center gap-2"><span class="label-caps">${escape_html(t("status.nodesLabel"))}</span> <span class="font-mono text-sm text-slate-200">`);
    if (nodes().length) $$renderer2.push(`<!--[0-->${escape_html(t("status.nodesCount").replace("{online}", String(onlineCount())).replace("{total}", String(nodes().length)))}`);
    else $$renderer2.push(`<!--[-1-->\u2014`);
    $$renderer2.push(`<!--]--></span></div> <div class="flex items-center gap-2"><span class="label-caps">${escape_html(t("status.monitorsLabel"))}</span> <span class="font-mono text-sm text-slate-200">`);
    if (monitors().length) $$renderer2.push(`<!--[0-->${escape_html(t("status.monitorsCount").replace("{up}", String(upCount())).replace("{total}", String(monitors().length)))}`);
    else $$renderer2.push(`<!--[-1-->\u2014`);
    $$renderer2.push(`<!--]--></span></div> <div class="flex items-center gap-2"><span class="label-caps">${escape_html(t("status.updatedLabel"))}</span> <span class="font-mono text-sm text-slate-200">${escape_html(formatClock(void 0))}</span></div></div> <button type="button"${attr("disabled", refreshing, true)} class="inline-flex items-center gap-2 rounded-full border border-iris/40 bg-iris/10 px-4 py-1.5 text-sm text-iris transition-colors hover:bg-iris/20 disabled:cursor-not-allowed disabled:opacity-50"><svg${attr_class(`h-3.5 w-3.5 `)} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36" stroke-linecap="round"></path><path d="M21 3v6h-6" stroke-linecap="round" stroke-linejoin="round"></path></svg> ${escape_html(t("status.refresh").replace("{seconds}", String(nextRefreshIn)))}</button></section> `);
    if (errors().length > 0) {
      $$renderer2.push(`<!--[0--><div class="mb-8 space-y-2"><!--[-->`);
      const each_array = ensure_array_like(errors());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let [source, message] = each_array[$$index];
        $$renderer2.push(`<div class="flex items-center gap-2 rounded-lg border border-warn/30 bg-warn/5 px-4 py-2 text-xs text-warn"><span class="font-mono uppercase">${escape_html(source)}</span> <span>\u2014 ${escape_html(message)}</span></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--> `);
    $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]--> `);
    if (loading()) {
      $$renderer2.push(`<!--[0--><div class="mb-10" role="status" aria-live="polite" aria-busy="true"><div class="panel mb-6 flex items-center gap-3 p-4"><svg class="h-4 w-4 shrink-0 animate-spin text-iris" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36" stroke-linecap="round"></path></svg> <div><p class="text-sm text-slate-200">${escape_html(t("status.loadingTitle"))}</p> <p class="mt-0.5 text-xs text-dim">${escape_html(t("status.loadingText"))}</p></div></div> `);
      StatusSkeleton($$renderer2, {});
      $$renderer2.push(`<!----></div>`);
    } else if (nodes().length === 0 && monitors().length === 0) $$renderer2.push(`<!--[1--><div class="panel p-10 text-center"><p class="text-lg font-semibold text-slate-200">${escape_html(t("status.unavailableTitle"))}</p> <p class="mx-auto mt-2 max-w-md text-sm text-dim">${escape_html(t("status.unavailableText"))}</p> <button type="button" class="mt-6 rounded-full border border-iris/40 bg-iris/10 px-5 py-2 text-sm text-iris hover:bg-iris/20">${escape_html(t("common.retry"))}</button></div>`);
    else {
      $$renderer2.push("<!--[-1-->");
      if (monitors().length > 0) {
        $$renderer2.push(`<!--[0--><h2 class="label-caps mb-4">${escape_html(t("status.monitorsHeading"))}</h2> <div class="panel mb-10 divide-y divide-edge/60 rise"><!--[-->`);
        const each_array_1 = ensure_array_like(monitors());
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let monitor = each_array_1[$$index_1];
          $$renderer2.push(`<div class="flex items-center justify-between gap-4 px-5 py-3.5"><div class="flex min-w-0 items-center gap-3"><svg${attr_class(`h-4 w-4 shrink-0 ${monitor.status === "online" ? "text-signal" : "text-alert"}`)} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke-linecap="round"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke-linecap="round"></path></svg> <div class="min-w-0"><span class="truncate text-sm text-slate-200 block">${escape_html(monitor.name)}</span> `);
          if (monitor.type) $$renderer2.push(`<!--[0--><span class="label-caps text-[10px] text-dim">${escape_html(monitor.type)}</span>`);
          else $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<!--]--></div></div> <div class="flex items-center gap-4">`);
          UptimeGraph($$renderer2, { monitor });
          $$renderer2.push(`<!----> `);
          StatusBadge($$renderer2, { status: monitor.status });
          $$renderer2.push(`<!----></div></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      } else $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--]--> `);
      if (nodes().length > 0) {
        $$renderer2.push(`<!--[0--><h2 class="label-caps mb-4">${escape_html(t("status.nodesHeading"))}</h2> <div class="mb-10 grid gap-5 rise sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        const each_array_2 = ensure_array_like(nodes());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let node = each_array_2[$$index_2];
          NodeCard($$renderer2, { node });
        }
        $$renderer2.push(`<!--]--></div>`);
      } else $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--> `);
    $$renderer2.push("<!--[-1-->");
    $$renderer2.push(`<!--]-->`);
  });
}
var RELATIVE_UNITS;
var init_page_svelte = __esm({
  ".svelte-kit/output/server/entries/pages/status/_page.svelte.js"() {
    init_server22();
    init_index_server();
    init_config2();
    init_index_svelte();
    __name(StatusBadge, "StatusBadge");
    RELATIVE_UNITS = [
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60]
    ];
    __name(formatRelative, "formatRelative");
    __name(formatClock, "formatClock");
    __name(formatPercent, "formatPercent");
    __name(NodeCard, "NodeCard");
    __name(UptimeGraph, "UptimeGraph");
    __name(StatusSkeleton, "StatusSkeleton");
    __name(_page, "_page");
  }
});

// .svelte-kit/output/server/nodes/5.js
var __exports3 = {};
__export(__exports3, {
  component: () => component3,
  fonts: () => fonts3,
  imports: () => imports3,
  index: () => index3,
  stylesheets: () => stylesheets3,
  universal: () => page_exports,
  universal_id: () => universal_id
});
var index3, component_cache3, component3, universal_id, imports3, stylesheets3, fonts3;
var init__3 = __esm({
  ".svelte-kit/output/server/nodes/5.js"() {
    init_page();
    index3 = 5;
    component3 = /* @__PURE__ */ __name(async () => component_cache3 ??= (await Promise.resolve().then(() => (init_page_svelte(), page_svelte_exports))).default, "component");
    universal_id = "src/routes/status/+page.js";
    imports3 = ["_app/immutable/nodes/5.-3ATN8IV.js", "_app/immutable/chunks/DK3Fl9T5.js", "_app/immutable/chunks/Cfr-_wjY.js", "_app/immutable/chunks/BUyBx1T_.js", "_app/immutable/chunks/BXq5104r.js", "_app/immutable/chunks/DCz6UJ3j.js"];
    stylesheets3 = [];
    fonts3 = [];
  }
});

// .svelte-kit/output/server/entries/endpoints/api/status/_server.js
var server_exports = {};
__export(server_exports, {
  GET: () => GET
});
function readEnv(key, platform) {
  const val = platform?.env?.[key] ?? private_exports?.[key] ?? cfWorkersEnv?.[key];
  return typeof val === "string" && val.length > 0 ? val : void 0;
}
function pathOf(url2) {
  try {
    const u = new URL(url2);
    return `${u.host}${u.pathname}`;
  } catch {
    return url2;
  }
}
function snippet(text2, max = 160) {
  return String(text2).replace(/\s+/g, " ").trim().slice(0, max);
}
async function describeFailure(res) {
  let detail = "";
  try {
    const text2 = await res.text();
    try {
      const body = JSON.parse(text2);
      detail = body?.message ?? body?.error ?? body?.data?.message ?? body?.data ?? "";
      if (typeof detail === "object") detail = "";
    } catch {
      detail = text2;
    }
  } catch {
  }
  return `HTTP ${res.status}${detail ? ` (${snippet(detail)})` : ""}`;
}
function normalizeBaseUrl(url2) {
  return url2?.trim().replace(/\/+$/, "");
}
function toPercent(value) {
  if (value === null || value === void 0) return null;
  if (typeof value === "object") {
    if (value.percent !== void 0 && value.percent !== null) return toPercent(value.percent);
    if (value.value !== void 0 && value.value !== null) return toPercent(value.value);
    if (value.used !== void 0 && value.total !== void 0) {
      const u = Number(value.used), t2 = Number(value.total);
      if (Number.isFinite(u) && Number.isFinite(t2) && t2 > 0) return toPercent(u / t2 * 100);
    }
    return null;
  }
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  const scaled = n > 0 && n <= 1 ? n * 100 : n;
  return Math.min(Math.max(Math.round(scaled * 10) / 10, 0), 100);
}
function readBeszelStat(system, key) {
  return system?.info?.[key] ?? system?.[key];
}
function readBeszelSpec(system, key) {
  const value = system?.stats?.[key] ?? system?.info?.[key] ?? system?.details?.[key] ?? system?.[key];
  return value === null || value === void 0 ? null : value;
}
function guessNodeType(name = "") {
  return /(vps|bastion|tunnel|proxy|svr|ovh|cloud|hetzner|digitalocean)/i.test(name) ? "VPS Tunnel" : "Bare Metal (Home)";
}
async function tryPasswordAuth(url2, identity, password, timeoutMs = FETCH_TIMEOUT_MS) {
  try {
    const res = await fetch(url2, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        identity,
        password
      }),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store"
    });
    if (!res.ok) return { error: `${pathOf(url2)} \u2192 ${await describeFailure(res)}` };
    const body = await res.json();
    if (typeof body?.token === "string" && body.token.length > 0) return { token: body.token };
    return { error: `${pathOf(url2)} \u2192 HTTP 200 but response contains no token` };
  } catch (err) {
    return { error: `${pathOf(url2)} \u2192 ${snippet(err?.message ?? err, 80)}` };
  }
}
function cachedBeszelToken() {
  const now = Date.now();
  if (beszelTokenCache.token && now < beszelTokenCache.expiresAt) return beszelTokenCache.token;
  return null;
}
function cacheBeszelToken(token) {
  beszelTokenCache = {
    token,
    expiresAt: Date.now() + BESZEL_TOKEN_TTL_MS
  };
}
function clearBeszelTokenCache() {
  beszelTokenCache = {
    token: null,
    expiresAt: 0
  };
}
async function fetchBeszelNodes(platform) {
  const base = normalizeBaseUrl(readEnv("BESZEL_URL", platform));
  const staticToken = readEnv("BESZEL_TOKEN", platform);
  const email = readEnv("BESZEL_EMAIL", platform);
  const password = readEnv("BESZEL_PASSWORD", platform);
  if (!base || !staticToken && (!email || !password)) return {
    nodes: [],
    error: "Beszel not configured \u2014 set BESZEL_URL and either BESZEL_TOKEN or BESZEL_EMAIL/BESZEL_PASSWORD"
  };
  const strategies = [`${base}/api/collections/users/auth-with-password`];
  const systemsUrl = `${base}/api/collections/systems/records?perPage=100&sort=-updated`;
  const attempts = [];
  async function resolveToken() {
    if (staticToken) return staticToken;
    let token2 = cachedBeszelToken();
    if (token2) return token2;
    if (!email || !password) return null;
    for (const url2 of strategies) {
      const result = await tryPasswordAuth(url2, email, password, BESZEL_AUTH_TIMEOUT_MS);
      if (result.token) {
        cacheBeszelToken(result.token);
        return result.token;
      }
      attempts.push(result.error);
    }
    return null;
  }
  __name(resolveToken, "resolveToken");
  let token = await resolveToken();
  if (!token) return {
    nodes: [],
    error: attempts.length > 0 ? `Beszel auth failed \u2014 ${attempts.join(" | ")}` : "Beszel auth failed \u2014 no valid token"
  };
  let systems;
  for (let attempt = 0; attempt < 2; attempt++) try {
    const res = await fetch(systemsUrl, {
      headers: { Authorization: token },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: "no-store"
    });
    if (res.ok) {
      systems = await res.json();
      break;
    }
    if (res.status === 401 && attempt === 0) {
      clearBeszelTokenCache();
      token = await resolveToken();
      if (!token) return {
        nodes: [],
        error: `Beszel auth failed \u2014 ${attempts.join(" | ")}`
      };
      continue;
    }
    return {
      nodes: [],
      error: `Beszel systems fetch \u2014 ${await describeFailure(res)}`
    };
  } catch (err) {
    return {
      nodes: [],
      error: `Beszel systems fetch \u2014 ${snippet(err?.message ?? err, 80)}`
    };
  }
  return {
    nodes: (Array.isArray(systems?.items) ? systems.items : []).map((system, index4) => {
      const rawStatus = String(system?.status ?? "").toLowerCase();
      return {
        id: String(system?.id ?? `node-${index4 + 1}`),
        name: String(system?.name ?? `Node ${index4 + 1}`),
        status: ONLINE_STATUSES.has(rawStatus) ? "online" : "offline",
        cpu: toPercent(readBeszelStat(system, "cpu")),
        memory: toPercent(readBeszelStat(system, "mp")),
        disk: toPercent(readBeszelStat(system, "dp")),
        cpuModel: readBeszelSpec(system, "m"),
        cpuCores: readBeszelSpec(system, "c"),
        cpuThreads: readBeszelSpec(system, "t"),
        type: guessNodeType(String(system?.name ?? "")),
        updated: system?.updated ?? null
      };
    }),
    error: null
  };
}
async function fetchUptimeRobotMonitors(platform) {
  const apiKey = readEnv("UPTIMEROBOT_API_KEY", platform);
  if (!apiKey) return {
    monitors: [],
    error: null
  };
  try {
    const res = await fetch("https://api.uptimerobot.com/v3/monitors", {
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      cache: "no-store"
    });
    if (!res.ok) return {
      monitors: [],
      error: `UptimeRobot getMonitors \u2014 ${await describeFailure(res)}`
    };
    const body = await res.json();
    return {
      monitors: (Array.isArray(body?.data) ? body.data : []).map((m, index4) => {
        const li = m.lastIncident ?? null;
        return {
          id: String(m.id ?? `um-${index4 + 1}`),
          name: String(m.friendlyName ?? `Monitor ${m.id ?? index4 + 1}`),
          status: UPTIMEROBOT_STATUS[String(m.status ?? "").toUpperCase()] ?? "unknown",
          url: m.url ?? null,
          type: String(m.type ?? ""),
          currentStateDuration: typeof m.currentStateDuration === "number" ? m.currentStateDuration : null,
          lastIncident: li ? {
            startedAt: li.startedAt ?? null,
            duration: typeof li.duration === "number" ? li.duration : null,
            status: li.status ?? null
          } : null
        };
      }),
      error: null
    };
  } catch (err) {
    return {
      monitors: [],
      error: `UptimeRobot getMonitors \u2014 ${snippet(err?.message ?? err, 80)}`
    };
  }
}
async function buildStatusPayload(platform) {
  const [beszel, uptimerobot] = await Promise.allSettled([fetchBeszelNodes(platform), fetchUptimeRobotMonitors(platform)]);
  const beszelResult = beszel.status === "fulfilled" ? beszel.value : {
    nodes: [],
    error: String(beszel.reason?.message ?? beszel.reason)
  };
  const uptimerobotResult = uptimerobot.status === "fulfilled" ? uptimerobot.value : {
    monitors: [],
    error: String(uptimerobot.reason?.message ?? uptimerobot.reason)
  };
  const errors = {};
  if (beszelResult.error) errors.beszel = beszelResult.error;
  if (uptimerobotResult.error) errors.uptimerobot = uptimerobotResult.error;
  return {
    success: beszelResult.nodes.length > 0 || uptimerobotResult.monitors.length > 0,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    nodes: beszelResult.nodes,
    monitors: uptimerobotResult.monitors,
    ...Object.keys(errors).length > 0 ? { errors } : {}
  };
}
function refreshStatus(platform) {
  if (!statusRefresh) statusRefresh = buildStatusPayload(platform).then((payload2) => {
    const previous = statusCache.payload;
    const previousUsable = previous && (previous.nodes.length > 0 || previous.monitors.length > 0) && Date.now() - statusCache.at < STATUS_STALE_TTL_MS;
    statusCache = payload2.nodes.length > 0 || payload2.monitors.length > 0 || !previousUsable ? {
      payload: payload2,
      at: Date.now()
    } : {
      payload: {
        ...payload2,
        nodes: previous.nodes,
        monitors: previous.monitors,
        timestamp: previous.timestamp
      },
      at: Date.now()
    };
    return statusCache.payload;
  }).catch((err) => {
    if (statusCache.payload) return statusCache.payload;
    return {
      success: false,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      nodes: [],
      monitors: [],
      errors: { api: String(err?.message ?? err) }
    };
  }).finally(() => {
    statusRefresh = null;
  });
  return statusRefresh;
}
var __defProp2, __exportAll, private_exports, cfWorkersEnv, FETCH_TIMEOUT_MS, BESZEL_AUTH_TIMEOUT_MS, BESZEL_TOKEN_TTL_MS, ONLINE_STATUSES, UPTIMEROBOT_STATUS, beszelTokenCache, STATUS_FRESH_TTL_MS, STATUS_STALE_TTL_MS, statusCache, statusRefresh, STATUS_HEADERS, GET;
var init_server3 = __esm({
  async ".svelte-kit/output/server/entries/endpoints/api/status/_server.js"() {
    init_shared_warnings();
    init_exports();
    __defProp2 = Object.defineProperty;
    __exportAll = /* @__PURE__ */ __name((all, no_symbols) => {
      let target = {};
      for (var name in all) __defProp2(target, name, {
        get: all[name],
        enumerable: true
      });
      if (!no_symbols) __defProp2(target, Symbol.toStringTag, { value: "Module" });
      return target;
    }, "__exportAll");
    private_exports = /* @__PURE__ */ __exportAll({});
    cfWorkersEnv = {};
    try {
      cfWorkersEnv = (await import("cloudflare:workers")).env || {};
    } catch {
    }
    FETCH_TIMEOUT_MS = 5e3;
    BESZEL_AUTH_TIMEOUT_MS = 2e4;
    BESZEL_TOKEN_TTL_MS = 108e4;
    ONLINE_STATUSES = /* @__PURE__ */ new Set([
      "up",
      "online",
      "ok",
      "active",
      "running",
      "healthy",
      "true"
    ]);
    UPTIMEROBOT_STATUS = {
      UP: "online",
      STARTED: "online",
      LOOKS_DOWN: "offline",
      DOWN: "offline",
      PAUSED: "inactive"
    };
    __name(readEnv, "readEnv");
    __name(pathOf, "pathOf");
    __name(snippet, "snippet");
    __name(describeFailure, "describeFailure");
    __name(normalizeBaseUrl, "normalizeBaseUrl");
    __name(toPercent, "toPercent");
    __name(readBeszelStat, "readBeszelStat");
    __name(readBeszelSpec, "readBeszelSpec");
    __name(guessNodeType, "guessNodeType");
    __name(tryPasswordAuth, "tryPasswordAuth");
    beszelTokenCache = {
      token: null,
      expiresAt: 0
    };
    __name(cachedBeszelToken, "cachedBeszelToken");
    __name(cacheBeszelToken, "cacheBeszelToken");
    __name(clearBeszelTokenCache, "clearBeszelTokenCache");
    __name(fetchBeszelNodes, "fetchBeszelNodes");
    __name(fetchUptimeRobotMonitors, "fetchUptimeRobotMonitors");
    STATUS_FRESH_TTL_MS = 15e3;
    STATUS_STALE_TTL_MS = 3e5;
    statusCache = {
      payload: null,
      at: 0
    };
    statusRefresh = null;
    __name(buildStatusPayload, "buildStatusPayload");
    __name(refreshStatus, "refreshStatus");
    STATUS_HEADERS = { "Cache-Control": "public, max-age=15, s-maxage=15, stale-while-revalidate=30" };
    GET = /* @__PURE__ */ __name(async ({ platform }) => {
      const now = Date.now();
      if (statusCache.payload && now - statusCache.at < STATUS_FRESH_TTL_MS) return json(statusCache.payload, { headers: {
        ...STATUS_HEADERS,
        "X-Cache": "hit"
      } });
      const refresh = refreshStatus(platform);
      if (statusCache.payload && now - statusCache.at < STATUS_STALE_TTL_MS) return json(statusCache.payload, { headers: {
        ...STATUS_HEADERS,
        "X-Cache": "stale"
      } });
      const payload2 = await refresh;
      return json(payload2, { headers: {
        ...STATUS_HEADERS,
        "X-Cache": "miss"
      } });
    }, "GET");
  }
});

// .svelte-kit/output/server/chunks/server.js
var prerendering = false;
function set_building() {
}
__name(set_building, "set_building");
function set_prerendering() {
  prerendering = true;
}
__name(set_prerendering, "set_prerendering");

// .svelte-kit/output/server/index.js
init_shared_warnings();
init_internal2();
async function configure({ building, prerendering: prerendering2, manifest: manifest3, read, assets: assets3, fix_stack_trace: fix_stack_trace2, env: env2 }) {
  if (building) {
    set_building();
    enable_verbose_errors();
  }
  if (prerendering2) set_prerendering();
  if (manifest3) set_manifest(manifest3);
  if (read) set_read_implementation(read);
  if (assets3 !== void 0) set_assets(assets3);
  if (fix_stack_trace2) set_fix_stack_trace(fix_stack_trace2);
  const instance = await Promise.resolve().then(() => (init_instance(), instance_exports));
  if (env2) instance.set_env(env2);
  return instance;
}
__name(configure, "configure");
function create_server(manifest3) {
  let server2;
  return {
    init: /* @__PURE__ */ __name(async ({ env: env2, read }) => {
      server2 = await configure({
        manifest: manifest3,
        env: env2,
        read
      });
      await server2.init();
    }, "init"),
    /** @type {import('types').ServerInstance['respond']} */
    respond: /* @__PURE__ */ __name((request, options2) => server2.respond(request, options2), "respond")
  };
}
__name(create_server, "create_server");

// .svelte-kit/cloudflare-tmp/server.js
var manifest2 = (() => {
  function __memo(fn) {
    let value;
    return () => value ??= value = fn();
  }
  __name(__memo, "__memo");
  return {
    app_dir: "_app",
    app_path: "_app",
    assets: /* @__PURE__ */ new Set([".assetsignore", "favicon.png"]),
    mime_types: { ".png": "image/png" },
    client: { start: "_app/immutable/entry/start.C3BHULZk.js", app: "_app/immutable/entry/app.DOEUs5p9.js", imports: ["_app/immutable/entry/start.C3BHULZk.js", "_app/immutable/entry/payload.DSmR2FwN.js", "_app/immutable/chunks/CRzLMJPS.js", "_app/immutable/chunks/9SGaUhY0.js", "_app/immutable/chunks/Cfr-_wjY.js", "_app/immutable/chunks/CR_Ubrpa.js", "_app/immutable/entry/app.DOEUs5p9.js"], stylesheets: [], fonts: [], uses_env_dynamic_public: false },
    nodes: [
      __memo(() => Promise.resolve().then(() => (init__(), __exports))),
      __memo(() => Promise.resolve().then(() => (init__2(), __exports2))),
      __memo(() => Promise.resolve().then(() => (init__3(), __exports3)))
    ],
    remotes: {},
    routes: [
      {
        id: "/api/status",
        pattern: /^\/api\/status\/?$/,
        params: [],
        page: null,
        endpoint: __memo(() => init_server3().then(() => server_exports))
      },
      {
        id: "/status",
        pattern: /^\/status\/?$/,
        params: [],
        page: { layouts: [0], errors: [1], leaf: 2 },
        endpoint: null
      }
    ],
    prerendered_routes: /* @__PURE__ */ new Set(["/", "/legal", "/services", "/tos"]),
    matchers: /* @__PURE__ */ __name(async () => {
      return {};
    }, "matchers"),
    server_assets: {}
  };
})();
var server = create_server(manifest2);

// .svelte-kit/cloudflare/_worker.js
import { env } from "cloudflare:workers";
var base_path = "";
var assets2 = /* @__PURE__ */ new Set([".assetsignore", "favicon.png"]);
var prerendered = /* @__PURE__ */ new Set(["/", "/legal", "/services", "/tos"]);
var immutable = `/${"_app"}/immutable/`;
var version_file = `/${"_app"}/version.json`;
var origin;
var initialized = server.init({
  env,
  read: /* @__PURE__ */ __name(async (file) => {
    const url2 = `${origin}/${file}`;
    const response = await env.ASSETS.fetch(url2);
    if (!response.ok) {
      throw new Error(
        `read(...) failed: could not fetch ${url2} (${response.status} ${response.statusText})`
      );
    }
    return response.body;
  }, "read")
});
var worker_default = {
  async fetch(req, env2) {
    if (!origin) {
      origin = new URL(req.url).origin;
    }
    await initialized;
    let { pathname, search } = new URL(req.url);
    try {
      pathname = decodeURIComponent(pathname);
    } catch {
    }
    const stripped_pathname = pathname.replace(/\/$/, "");
    let is_static_asset = false;
    const filename = stripped_pathname.slice(base_path.length + 1);
    if (filename) {
      is_static_asset = assets2.has(filename) || assets2.has(filename + "/index.html");
    }
    let location = pathname.at(-1) === "/" ? stripped_pathname : pathname + "/";
    if (is_static_asset || prerendered.has(pathname) || pathname === version_file || pathname.startsWith(immutable)) {
      let res = await env2.ASSETS.fetch(req);
      if (res.status >= 400) {
        res = new Response(res.body, res);
        res.headers.set("cache-control", "no-store");
      }
      return res;
    }
    if (location && prerendered.has(location)) {
      if (search) location += search;
      return new Response("", {
        status: 308,
        headers: {
          location
        }
      });
    }
    return await server.respond(req, {
      getClientAddress() {
        return (
          /** @type {string} */
          req.headers.get("cf-connecting-ip")
        );
      }
    });
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=_worker.js.map
