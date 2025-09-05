module.exports = function(grunt) {
  // Load package.json
  const pkg = grunt.file.readJSON('package.json');

  // Project configuration.
  grunt.initConfig({
    pkg: pkg,

    // Compile LESS
    less: {
      dev: {
        options: {
          sourceMap: true,
          sourceMapFilename: 'build/css/style.css.map'
        },
        files: {
          'build/css/style.css': 'src/less/style.less'
        }
      },
      prod: {
        options: {
          compress: true
        },
        files: {
          'build/css/style.min.css': 'src/less/style.less'
        }
      }
    },

    // Minify/Compress JavaScript
    uglify: {
      options: {
        banner: '/*! <%= pkg.name %> - built <%= grunt.template.today("yyyy-mm-dd HH:MM:ss") %> */\n'
      },
      build: {
        files: {
          'build/js/app.min.js': ['src/js/**/*.js']
        }
      }
    },

    // Watch (optional for development)
    watch: {
      styles: {
        files: ['src/less/**/*.less'],
        tasks: ['less']
      },
      scripts: {
        files: ['src/js/**/*.js'],
        tasks: ['uglify']
      }
    }
  });

  // Load the plugins that provide the tasks.
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-watch');

  // Default task(s).
  grunt.registerTask('default', ['less', 'uglify']);
};
