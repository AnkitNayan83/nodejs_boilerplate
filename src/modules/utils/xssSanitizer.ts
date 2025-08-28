import createDOMPurify from 'dompurify';
import { NextFunction, Request, Response } from 'express';
import { JSDOM } from 'jsdom';

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window as any);

const sanitizeValue = (value: any): any => {
  if (typeof value === 'string') {
    return DOMPurify.sanitize(value, { ALLOWED_TAGS: [] });
  }

  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }

  if (value !== null && typeof value === 'object') {
    const sanitizedObj: any = {};
    for (const [key, val] of Object.entries(value)) {
      sanitizedObj[key] = sanitizeValue(val);
    }
    return sanitizedObj;
  }

  return value;
};

const xssSanitizer = () => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (req.body) {
      req.body = sanitizeValue(req.body);
    }

    if (req.query) {
      req.query = sanitizeValue(req.query);
    }

    if (req.params) {
      req.params = sanitizeValue(req.params);
    }

    next();
  };
};

export default xssSanitizer;
