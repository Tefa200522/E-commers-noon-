import qs from "qs";

export class ApiFeatures {
  constructor(mongooseQuery, reqQuery) {
    this.mongooseQuery = mongooseQuery;
    this.reqQuery = reqQuery;
  }

  filter() {
    const parsedQuery = qs.parse(this.reqQuery);

    const queryObj = { ...parsedQuery };
    const excludeFields = ["page", "sort", "limit", "fields", "keyword"];
    excludeFields.forEach((field) => delete queryObj[field]);
    //<= && >=
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.mongooseQuery = this.mongooseQuery.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.reqQuery.sort) {
      const sortBy = this.reqQuery.sort.split(",").join(" ");
      this.mongooseQuery = this.mongooseQuery.sort(sortBy);
    } else {
      this.mongooseQuery = this.mongooseQuery.sort("-createdAt");
    }
    return this;
  }

  limitFields() {
    if (this.reqQuery.fields) {
      const fields = this.reqQuery.fields.split(",").join(" ");
      this.mongooseQuery = this.mongooseQuery.select(fields);
    } else {
      this.mongooseQuery = this.mongooseQuery.select("-__v");
    }
    return this;
  }

  paginate(countDocuments) {
    const page = this.reqQuery.page * 1 || 1;
    const limit = this.reqQuery.limit * 1 || 50;
    const skip = (page - 1) * limit;
    const endIndex = page* limit;

    const pagination = {}
    pagination.currentPage = page,
    pagination.limit = limit,
    pagination.numberOfPages = Math.ceil(countDocuments / limit)
    
    //nextPage && previcePage
    if (endIndex < countDocuments) {
        pagination.next = page + 1
    }
    if (skip > 0) {
        pagination.prev = page - 1
    }
    this.mongooseQuery = this.mongooseQuery.skip(skip).limit(limit);
    this.paginationResult = pagination;
    return this;
  }

  search() {
    if (this.reqQuery.keyword) {
      this.mongooseQuery = this.mongooseQuery.find({
        $or: [
          { title: { $regex: this.reqQuery.keyword, $options: "i" } },
          { description: { $regex: this.reqQuery.keyword, $options: "i" } },
          { name: {$regex: this.reqQuery.keyword, $options: "i"}}
        ],
      });
    }
    return this;
  }
}