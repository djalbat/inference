"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return _default;
    }
});
const _reaction = require("reaction");
const _dispatcher = /*#__PURE__*/ _interop_require_default(require("../dispatcher"));
const _constants = require("../constants");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const FilterLink = (props, context)=>{
    const { children, filter } = props, className = `${filter} filter`, firstChild = first(children), text = firstChild.getText();
    return /*#__PURE__*/ _reaction.React.createElement("div", {
        className: className
    }, /*#__PURE__*/ _reaction.React.createElement("a", {
        href: "#",
        onClick: (event)=>{
            event.preventDefault();
            const type = _constants.SET_VISIBILITY_FILTER, visibilityFilter = filter, action = {
                type,
                visibilityFilter
            };
            _dispatcher.default.dispatch(action);
        }
    }, text), /*#__PURE__*/ _reaction.React.createElement("span", null, text));
};
const _default = FilterLink;
function first(array) {
    return array[0];
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9leGFtcGxlL2luZmVyZW5jZUFwcC9jb21wb25lbnQvZmlsdGVyTGluay5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgUmVhY3QgfSBmcm9tIFwicmVhY3Rpb25cIjtcblxuaW1wb3J0IGRpc3BhdGNoZXIgZnJvbSBcIi4uL2Rpc3BhdGNoZXJcIjtcblxuaW1wb3J0IHsgU0VUX1ZJU0lCSUxJVFlfRklMVEVSIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5jb25zdCBGaWx0ZXJMaW5rID0gKHByb3BzLCBjb250ZXh0KSA9PiB7XG4gIGNvbnN0IHsgY2hpbGRyZW4sIGZpbHRlciB9ID0gcHJvcHMsXG4gICAgICAgIGNsYXNzTmFtZSA9IGAke2ZpbHRlcn0gZmlsdGVyYCxcbiAgICAgICAgZmlyc3RDaGlsZCA9IGZpcnN0KGNoaWxkcmVuKSxcbiAgICAgICAgdGV4dCA9IGZpcnN0Q2hpbGQuZ2V0VGV4dCgpO1xuXG4gIHJldHVybiAoXG5cbiAgICA8ZGl2IGNsYXNzTmFtZT17Y2xhc3NOYW1lfT5cbiAgICAgIDxhIGhyZWY9XCIjXCJcbiAgICAgICAgIG9uQ2xpY2s9eyhldmVudCkgPT4ge1xuXG4gICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgICAgY29uc3QgdHlwZSA9IFNFVF9WSVNJQklMSVRZX0ZJTFRFUixcbiAgICAgICAgICAgICAgICAgdmlzaWJpbGl0eUZpbHRlciA9IGZpbHRlcixcbiAgICAgICAgICAgICAgICAgYWN0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgIHR5cGUsXG4gICAgICAgICAgICAgICAgICAgdmlzaWJpbGl0eUZpbHRlclxuICAgICAgICAgICAgICAgICB9O1xuXG4gICAgICAgICAgIGRpc3BhdGNoZXIuZGlzcGF0Y2goYWN0aW9uKTtcblxuICAgICAgICAgfX1cbiAgICAgID5cbiAgICAgICAge3RleHR9XG4gICAgICA8L2E+XG4gICAgICA8c3Bhbj5cbiAgICAgICAge3RleHR9XG4gICAgICA8L3NwYW4+XG4gICAgPC9kaXY+XG4gICk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBGaWx0ZXJMaW5rO1xuXG5mdW5jdGlvbiBmaXJzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbMF07fVxuIl0sIm5hbWVzIjpbIkZpbHRlckxpbmsiLCJwcm9wcyIsImNvbnRleHQiLCJjaGlsZHJlbiIsImZpbHRlciIsImNsYXNzTmFtZSIsImZpcnN0Q2hpbGQiLCJmaXJzdCIsInRleHQiLCJnZXRUZXh0IiwiZGl2IiwiYSIsImhyZWYiLCJvbkNsaWNrIiwiZXZlbnQiLCJwcmV2ZW50RGVmYXVsdCIsInR5cGUiLCJTRVRfVklTSUJJTElUWV9GSUxURVIiLCJ2aXNpYmlsaXR5RmlsdGVyIiwiYWN0aW9uIiwiZGlzcGF0Y2hlciIsImRpc3BhdGNoIiwic3BhbiIsImFycmF5Il0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkEwQ0E7OztlQUFBOzs7MEJBeENzQjttRUFFQzsyQkFFZTs7Ozs7O0FBRXRDLE1BQU1BLGFBQWEsQ0FBQ0MsT0FBT0M7SUFDekIsTUFBTSxFQUFFQyxRQUFRLEVBQUVDLE1BQU0sRUFBRSxHQUFHSCxPQUN2QkksWUFBWSxHQUFHRCxPQUFPLE9BQU8sQ0FBQyxFQUM5QkUsYUFBYUMsTUFBTUosV0FDbkJLLE9BQU9GLFdBQVdHLE9BQU87SUFFL0IscUJBRUUsOEJBQUNDO1FBQUlMLFdBQVdBO3FCQUNkLDhCQUFDTTtRQUFFQyxNQUFLO1FBQ0xDLFNBQVMsQ0FBQ0M7WUFFUkEsTUFBTUMsY0FBYztZQUVwQixNQUFNQyxPQUFPQyxnQ0FBcUIsRUFDNUJDLG1CQUFtQmQsUUFDbkJlLFNBQVM7Z0JBQ1BIO2dCQUNBRTtZQUNGO1lBRU5FLG1CQUFVLENBQUNDLFFBQVEsQ0FBQ0Y7UUFFdEI7T0FFQVgscUJBRUgsOEJBQUNjLGNBQ0VkO0FBSVQ7TUFFQSxXQUFlUjtBQUVmLFNBQVNPLE1BQU1nQixLQUFLO0lBQUksT0FBT0EsS0FBSyxDQUFDLEVBQUU7QUFBQyJ9