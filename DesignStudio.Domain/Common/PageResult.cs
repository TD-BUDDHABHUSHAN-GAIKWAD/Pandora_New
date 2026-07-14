using System;
using System.Collections.Generic;
using System.Text;

namespace DesignStudio.Domain.Common
{
    public  class PageResult<T>
    {
        public IEnumerable<T> Items { get; set; } = [];
        public int TotalCount {  get; set; }
        public int PageNumber {  get; set; }
        public int PageSize {  get; set; }
        public int TotalPages => (int)Math.Ceiling(TotalCount / (double)PageSize);
    }
}
